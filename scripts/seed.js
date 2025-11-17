const mongoose = require("mongoose");
const Product = require("../models/Product");
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });

const products = [
  {
    name: "Velvet Dream",
    description: "A delicious red velvet cake with cream cheese frosting",
    price: 35.0,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ],
    category: "Birthday Cakes",
    featured: true,
    inStock: true,
  },
  {
    name: "Chocolate Fudge",
    description:
      "Rich chocolate cake with fudge frosting and chocolate shavings",
    price: 42.0,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ],
    category: "Birthday Cakes",
    featured: true,
    inStock: true,
  },
  {
    name: "Rainbow Sprinkle",
    description:
      "Colorful layered cake with rainbow sprinkles and vanilla frosting",
    price: 50.0,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ],
    category: "Birthday Cakes",
    featured: true,
    inStock: true,
  },
  {
    name: "Strawberry Love",
    description:
      "Fresh strawberry cake with whipped cream and fresh strawberries",
    price: 38.0,
    images: [
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
    ],
    category: "Birthday Cakes",
    featured: true,
    inStock: true,
  },
  {
    name: "Strawberry Shortcake",
    description: "Classic shortcake with fresh strawberries and cream",
    price: 12.5,
    images: [
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
    ],
    category: "Pastries",
    featured: false,
    inStock: true,
  },
  {
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with molten center, dusted with powdered sugar",
    price: 14.0,
    images: ["https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800"],
    category: "Pastries",
    featured: false,
    inStock: true,
  },
  {
    name: "Red Velvet Delight",
    description: "Moist red velvet layers with cream cheese frosting",
    price: 15.75,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ],
    category: "Cupcakes",
    featured: false,
    inStock: true,
  },
  {
    name: "Classic Cheesecake",
    description: "Creamy cheesecake with graham cracker crust",
    price: 13.25,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    ],
    category: "Pastries",
    featured: false,
    inStock: true,
  },
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/sweetmoments",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log("✅ Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing products");

    // Insert seed products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedProducts();
