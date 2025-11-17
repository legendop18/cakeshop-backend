# Sweet Moments Backend API

Backend API server for the Sweet Moments Bakery mobile application.

## Features

- User authentication (JWT)
- Product management
- Shopping cart functionality
- Order management
- User profile management
- RESTful API design

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/sweetmoments
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:8081
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if installed as service, it should start automatically)
# Or use MongoDB Atlas (cloud) and update MONGODB_URI

# Mac/Linux
mongod
```

### 4. Run the Server

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products

- `GET /api/products` - Get all products (with optional filters: category, featured, search)
- `GET /api/products/:id` - Get single product

### Cart (Protected)

- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:id` - Update cart item quantity
- `DELETE /api/cart/items/:id` - Remove item from cart

### Orders (Protected)

- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order

### User (Protected)

- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## API Response Format

All responses follow this format:

```json
{
  "data": {},
  "message": "Success message",
  "error": "Error message (if any)"
}
```

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Database Schema

### User

- name, email, password, phone, profileImage, addresses, createdAt

### Product

- name, description, price, images, category, featured, inStock, options, createdAt

### Cart

- user, items[], updatedAt

### Order

- userId, items[], address, paymentMethod, subtotal, tax, total, status, createdAt, estimatedDelivery

## Development

### Seed Data (Optional)

You can create a seed script to populate initial products. Create `scripts/seed.js`:

```javascript
const mongoose = require("mongoose");
const Product = require("../models/Product");
require("dotenv").config();

// Add seed products here
```

## Notes

- The backend uses MongoDB. Make sure MongoDB is installed and running.
- For production, use a strong JWT_SECRET and secure MongoDB connection.
- File uploads for product images can be added using multer middleware.
- Consider adding rate limiting and input sanitization for production.
