
const express = require("express");
const mongoose = require("mongoose");

const Order = require("../models/Order");

const {
  authenticateUser,
  authorizeAdmin
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all customer orders (Admin only)
router.get("/orders", authenticateUser, authorizeAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Admin orders error:", error);

    res.status(500).json({
      message: "Failed to fetch all orders"
    });
  }
});

// Update order status (Admin only)
router.patch(
  "/orders/:id/status",
  authenticateUser,
  authorizeAdmin,
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "Pending",
        "Confirmed",
        "Preparing",
        "Delivered",
        "Cancelled"
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid order status"
        });
      }

      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          message: "Invalid order ID"
        });
      }

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      );

      if (!order) {
        return res.status(404).json({
          message: "Order not found"
        });
      }

      res.status(200).json({
        message: "Order status updated successfully",
        order
      });
    } catch (error) {
      console.error("Status update error:", error);

      res.status(500).json({
        message: "Failed to update order status"
      });
    }
  }
);

module.exports = router;
