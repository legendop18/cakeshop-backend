const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All order routes require authentication
router.use(protect);

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private
router.post("/", async (req, res) => {
  try {
    const { addressId, paymentMethod } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // Get user's address (simplified - in real app, fetch from user's addresses)
    const address = {
      street: req.body.address?.street || "123 Main St",
      city: req.body.address?.city || "City",
      state: req.body.address?.state || "State",
      zipCode: req.body.address?.zipCode || "12345",
      country: req.body.address?.country || "Country",
    };

    // Calculate totals
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    // Create order
    const order = await Order.create({
      userId: req.user._id,
      items: cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
        selectedOptions: item.selectedOptions || new Map(),
        price: item.price,
      })),
      address,
      paymentMethod: {
        type: paymentMethod.type || "cash",
        last4: paymentMethod.last4,
        brand: paymentMethod.brand,
      },
      subtotal,
      tax,
      total,
      status: "confirmed",
      estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000), // 45 minutes from now
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    await order.populate("items.product");

    res.status(201).json({
      data: {
        id: order._id.toString(),
        userId: order.userId.toString(),
        items: order.items.map((item) => ({
          id: item._id.toString(),
          product: item.product,
          quantity: item.quantity,
          selectedOptions: item.selectedOptions
            ? Object.fromEntries(item.selectedOptions)
            : {},
          price: item.price,
        })),
        address: order.address,
        paymentMethod: order.paymentMethod,
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
        estimatedDelivery: order.estimatedDelivery,
      },
      message: "Order created successfully",
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate("items.product")
      .sort({ createdAt: -1 });

    const formattedOrders = orders.map((order) => ({
      id: order._id.toString(),
      userId: order.userId.toString(),
      items: order.items.map((item) => ({
        id: item._id.toString(),
        product: item.product,
        quantity: item.quantity,
        selectedOptions: item.selectedOptions
          ? Object.fromEntries(item.selectedOptions)
          : {},
        price: item.price,
      })),
      address: order.address,
      paymentMethod: order.paymentMethod,
      subtotal: order.subtotal,
      tax: order.tax,
      total: order.total,
      status: order.status,
      createdAt: order.createdAt,
      estimatedDelivery: order.estimatedDelivery,
    }));

    res.json({
      data: formattedOrders,
      message: "Orders retrieved successfully",
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate("items.product");

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({
      data: {
        id: order._id.toString(),
        userId: order.userId.toString(),
        items: order.items.map((item) => ({
          id: item._id.toString(),
          product: item.product,
          quantity: item.quantity,
          selectedOptions: item.selectedOptions
            ? Object.fromEntries(item.selectedOptions)
            : {},
          price: item.price,
        })),
        address: order.address,
        paymentMethod: order.paymentMethod,
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
        estimatedDelivery: order.estimatedDelivery,
      },
      message: "Order retrieved successfully",
    });
  } catch (error) {
    console.error("Get order error:", error);
    if (error.name === "CastError") {
      return res.status(404).json({ error: "Order not found" });
    }
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
