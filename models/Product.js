const mongoose = require('mongoose');

const optionValueSchema = new mongoose.Schema({
  label: String,
  priceModifier: { type: Number, default: 0 },
});

const productOptionSchema = new mongoose.Schema({
  name: String,
  type: {
    type: String,
    enum: ['size', 'flavor', 'custom'],
  },
  values: [optionValueSchema],
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0,
  },
  images: [{
    type: String,
  }],
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: ['Birthday Cakes', 'Custom Cakes', 'Cupcakes', 'Cookies', 'Pastries'],
  },
  featured: {
    type: Boolean,
    default: false,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  options: [productOptionSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);

