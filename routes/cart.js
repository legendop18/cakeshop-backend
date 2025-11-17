const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All cart routes require authentication
router.use(protect);

const TAX_RATE = 0.08; // 8% tax

// Calculate cart totals
const calculateTotals = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  return { subtotal, tax, total };
};

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get("/", async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Format cart items
    const formattedItems = cart.items.map((item) => ({
      id: item._id.toString(),
      product: item.product,
      quantity: item.quantity,
      selectedOptions: item.selectedOptions
        ? Object.fromEntries(item.selectedOptions)
        : {},
      price: item.price,
    }));

    const { subtotal, tax, total } = calculateTotals(cart.items);

    res.json({
      data: {
        items: formattedItems,
        subtotal,
        tax,
        total,
      },
      message: "Cart retrieved successfully",
    });
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   POST /api/cart/items
// @desc    Add item to cart
// @access  Private
router.post("/items", async (req, res) => {
  try {
    const { productId, quantity, options } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Check if item already exists with same options
    const existingItemIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId &&
        JSON.stringify(
          Object.fromEntries(item.selectedOptions || new Map())
        ) === JSON.stringify(options || {})
    );

    if (existingItemIndex >= 0) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity || 1;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity: quantity || 1,
        selectedOptions: options ? new Map(Object.entries(options)) : new Map(),
        price: product.price,
      });
    }

    await cart.save();

    const newItem = cart.items[cart.items.length - 1];
    await cart.populate("items.product");

    res.status(201).json({
      data: {
        id: newItem._id.toString(),
        product: newItem.product,
        quantity: newItem.quantity,
        selectedOptions: newItem.selectedOptions
          ? Object.fromEntries(newItem.selectedOptions)
          : {},
        price: newItem.price,
      },
      message: "Item added to cart",
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   PUT /api/cart/items/:id
// @desc    Update cart item quantity
// @access  Private
router.put("/items/:id", async (req, res) => {
  try {
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const item = cart.items.id(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    if (quantity <= 0) {
      item.remove();
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    await cart.populate("items.product");

    const updatedItem = cart.items.id(req.params.id);
    if (!updatedItem) {
      return res.json({
        data: null,
        message: "Item removed from cart",
      });
    }

    res.json({
      data: {
        id: updatedItem._id.toString(),
        product: updatedItem.product,
        quantity: updatedItem.quantity,
        selectedOptions: updatedItem.selectedOptions
          ? Object.fromEntries(updatedItem.selectedOptions)
          : {},
        price: updatedItem.price,
      },
      message: "Cart item updated",
    });
  } catch (error) {
    console.error("Update cart item error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   DELETE /api/cart/items/:id
// @desc    Remove item from cart
// @access  Private
router.delete("/items/:id", async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const item = cart.items.id(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    item.remove();
    await cart.save();

    res.json({
      data: null,
      message: "Item removed from cart",
    });
  } catch (error) {
    console.error("Remove cart item error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
