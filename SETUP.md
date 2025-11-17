# Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create .env File
Create a `.env` file in the backend folder with:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/sweetmoments
JWT_SECRET=sweet-moments-secret-key-change-in-production
JWT_EXPIRE=7d
FRONTEND_URL=*
```

### 3. Start MongoDB
**Option A: Local MongoDB**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/sweetmoments`

**Option B: MongoDB Atlas (Cloud - Recommended)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string and update `MONGODB_URI` in `.env`

### 4. Seed Database (Optional)
```bash
npm run seed
```

### 5. Start Server
```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

## Your IP Address
Your computer's IP address is: **192.168.1.5**

The frontend is configured to use: `http://192.168.1.5:3000/api`

## Testing the API

Once the server is running, test it:
```bash
# Health check
curl http://localhost:3000/api/health

# Or open in browser
http://localhost:3000/api/health
```

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check if the connection string is correct
- For MongoDB Atlas, whitelist your IP address

### Network Error in App
- Make sure backend server is running on port 3000
- Check firewall settings (allow port 3000)
- Verify IP address matches: 192.168.1.5
- Make sure phone/emulator is on the same network

### Port Already in Use
- Change PORT in `.env` file
- Update frontend API_BASE_URL accordingly

