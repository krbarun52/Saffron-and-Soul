
const express = require("express");
const mongoose = require("mongoose");

const Order = require("../models/Order");
const Menu = require("../models/Menu");

const {
  authenticateUser,
  authorizeAdmin
} = require("../middleware/authMiddleware");

const router = express.Router();

// Create new order (single item or multiple items)
router.post("/", authenticateUser, async (req, res) => {
  try {
    const { mobile, deliveryAddress } = req.body;

    if (!mobile || !deliveryAddress) {
      return res.status(400).json({
        message: "Mobile number and delivery address are required"
      });
    }

    const cleanMobile = String(mobile).trim();
    const cleanAddress = String(deliveryAddress).trim();

    if (!/^[0-9]{10}$/.test(cleanMobile)) {
      return res.status(400).json({
        message: "Enter a valid 10-digit mobile number"
      });
    }

    if (cleanAddress.length < 5 || cleanAddress.length > 500) {
      return res.status(400).json({
        message: "Enter a valid delivery address"
      });
    }

    // Support both new cart requests and old single-item requests
    let requestedItems = req.body.items;

    if (!Array.isArray(requestedItems) && req.body.foodId) {
      requestedItems = [
        {
          foodId: req.body.foodId,
          quantity: req.body.quantity
        }
      ];
    }

    if (
      !Array.isArray(requestedItems) ||
      requestedItems.length === 0 ||
      requestedItems.length > 50
    ) {
      return res.status(400).json({
        message: "Your cart is empty or contains too many items"
      });
    }

    // Validate and combine duplicate food items
    const quantityMap = new Map();

    for (const item of requestedItems) {
      const { foodId, quantity } = item;

      if (!mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({
          message: "Invalid food item ID"
        });
      }

      const itemQuantity = Number(quantity);

      if (
        !Number.isSafeInteger(itemQuantity) ||
        itemQuantity < 1 ||
        itemQuantity > 99
      ) {
        return res.status(400).json({
          message: "Each item's quantity must be between 1 and 99"
        });
      }

      const id = String(foodId);
      quantityMap.set(
        id,
        (quantityMap.get(id) || 0) + itemQuantity
      );

      if (quantityMap.get(id) > 99) {
        return res.status(400).json({
          message: "Maximum quantity for one food item is 99"
        });
      }
    }

    // Fetch trusted food details and prices from MongoDB
    const foodIds = [...quantityMap.keys()];

    const menuItems = await Menu.find({
      _id: { $in: foodIds }
    });

    if (menuItems.length !== foodIds.length) {
      return res.status(404).json({
        message: "One or more food items were not found"
      });
    }

    // Calculate every item's subtotal using database prices
    const orderItems = menuItems.map((food) => {
      const quantity = quantityMap.get(String(food._id));
      const price = Number(food.price);

      if (!Number.isFinite(price) || price < 0) {
        throw new Error("Invalid food price in database");
      }

      return {
        foodId: food._id,
        foodName: food.name,
        price,
        quantity,
        subtotal: price * quantity
      };
    });

    // Calculate final total on the server
    const totalAmount = orderItems.reduce(
      (total, item) => total + item.subtotal,
      0
    );

    const totalQuantity = orderItems.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      customerName: req.user.name,
      mobile: cleanMobile,
      deliveryAddress: cleanAddress,
      items: orderItems,

      // Compatibility fields for older order-history UI
      foodItem: orderItems.map((item) => item.foodName).join(", "),
      quantity: totalQuantity,

      totalAmount
    });
    console.log("SAVED ORDER ITEMS:", JSON.stringify(order.items, null, 2));

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    console.error("Order creation error:", error.message);

    res.status(500).json({
      message: "Failed to place order"
    });
  }
});

// Get logged-in user's orders
router.get("/", authenticateUser, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders"
    });
  }
});

module.exports = router;
