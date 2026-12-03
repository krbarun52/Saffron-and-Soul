
const mongoose = require("mongoose");
require("dotenv").config();

const Menu = require("./models/Menu");

const foods = [
  { name: "Paneer Tikka", category: "Starters", description: "Char-grilled paneer marinated in smoky tandoori spices.", price: 229, image: "/food-images/paneer-tikka.webp" },
  { name: "Crispy Veg Spring Roll", category: "Starters", description: "Golden rolls packed with crunchy seasonal vegetables.", price: 149, image: "/food-images/spring-roll.webp" },
  { name: "Chicken Tikka", category: "Starters", description: "Juicy boneless chicken roasted with a classic tandoori marinade.", price: 279, image: "/food-images/chicken-tikka.webp" },
  { name: "Hara Bhara Kebab", category: "Starters", description: "A delicious mix of spinach, peas and fragrant Indian spices.", price: 179, image: "/food-images/hara-bhara-kebab.webp" },
  { name: "Butter Chicken", category: "Main Course", description: "Tender chicken in a rich tomato, butter and cream gravy.", price: 329, image: "/food-images/butter-chicken.webp" },
  { name: "Paneer Butter Masala", category: "Main Course", description: "Soft paneer cubes simmered in a silky makhani gravy.", price: 269, image: "/food-images/paneer-butter-masala.webp" },
  { name: "Dal Makhani", category: "Main Course", description: "Slow-cooked black lentils finished with butter and cream.", price: 219, image: "/food-images/dal-makhani.webp" },
  { name: "Kadai Chicken", category: "Main Course", description: "A bold North Indian curry with peppers and freshly ground spices.", price: 319, image: "/food-images/kadai-chicken.webp" },
  { name: "Veg Dum Biryani", category: "Biryani & Rice", description: "Fragrant basmati rice layered with vegetables and aromatic masala.", price: 239, image: "/food-images/veg-dum-biryani.webp" },
  { name: "Chicken Dum Biryani", category: "Biryani & Rice", description: "Dum-cooked basmati rice with tender chicken and whole spices.", price: 299, image: "/food-images/chicken-dum-biryani.webp" },
  { name: "Jeera Rice", category: "Biryani & Rice", description: "Fluffy basmati rice tempered with cumin and ghee.", price: 139, image: "/food-images/jeera-rice.webp" },
  { name: "Butter Naan", category: "Breads", description: "Soft tandoor-baked naan brushed with melted butter.", price: 49, image: "/food-images/butter-naan.webp" },
  { name: "Garlic Naan", category: "Breads", description: "Freshly baked naan topped with garlic, coriander and butter.", price: 69, image: "/food-images/garlic-naan.webp" },
  { name: "Tandoori Roti", category: "Breads", description: "Traditional whole-wheat roti cooked in a hot tandoor.", price: 35, image: "/food-images/tandoori-roti.webp" },
  { name: "Masala Dosa", category: "South Indian", description: "Crisp dosa filled with spiced potato, served with chutneys.", price: 159, image: "/food-images/masala-dosa.webp" },
  { name: "Idli Sambar", category: "South Indian", description: "Steamed soft idlis with warm sambar and coconut chutney.", price: 119, image: "/food-images/idli-sambar.webp" },
  { name: "Gulab Jamun", category: "Desserts", description: "Warm milk-solid dumplings soaked in cardamom sugar syrup.", price: 99, image: "/food-images/gulab-jamun.webp" },
  { name: "Rasmalai", category: "Desserts", description: "Soft chenna discs in chilled saffron and pistachio milk.", price: 129, image: "/food-images/rasmalai.webp" },
  { name: "Mango Lassi", category: "Drinks", description: "A cooling blend of ripe mango, yoghurt and a hint of cardamom.", price: 109, image: "/food-images/mango-lassi.webp" },
  { name: "Masala Chaas", category: "Drinks", description: "Refreshing salted buttermilk with roasted cumin and mint.", price: 69, image: "/food-images/masala-chaas.webp" }
];

async function seedMenu() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    for (const food of foods) {
      await Menu.updateOne(
        { name: food.name },
        { $set: food },
        { upsert: true }
      );
    }

    console.log("Successfully added/updated 20 menu items!");
  } catch (error) {
    console.error("Menu seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedMenu();
