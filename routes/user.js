const express = require("express");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const bcrypt = require("bcryptjs");

const router = express.Router();

// All user routes require authentication
router.use(protect);

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get("/profile", async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      data: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone,
        profileImage: user.profileImage,
        addresses: user.addresses,
        createdAt: user.createdAt,
      },
      message: "Profile retrieved successfully",
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put(
  "/profile",
  [
    body("email")
      .optional()
      .isEmail()
      .withMessage("Please provide a valid email"),
    body("name")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Name cannot be empty"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { name, email, phone, profileImage, password } = req.body;
      const updateData = {};

      if (name) updateData.name = name;
      if (email) {
        // Check if email is already taken by another user
        const emailExists = await User.findOne({
          email,
          _id: { $ne: req.user._id },
        });
        if (emailExists) {
          return res.status(400).json({ error: "Email already in use" });
        }
        updateData.email = email;
      }
      if (phone) updateData.phone = phone;
      if (profileImage) updateData.profileImage = profileImage;

      // Handle password update
      if (password) {
        if (password.length < 6) {
          return res
            .status(400)
            .json({ error: "Password must be at least 6 characters" });
        }
        updateData.password = await bcrypt.hash(password, 12);
      }

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      res.json({
        data: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          phone: user.phone,
          profileImage: user.profileImage,
          addresses: user.addresses,
          createdAt: user.createdAt,
        },
        message: "Profile updated successfully",
      });
    } catch (error) {
      console.error("Update profile error:", error);
      res.status(500).json({ error: "Server error" });
    }
  }
);

module.exports = router;
