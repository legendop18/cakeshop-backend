# Quick Start Guide

## 🚀 Start Backend Server

### Step 1: Open a Terminal
Navigate to the backend folder:
```bash
cd backend
```

### Step 2: Start the Server
```bash
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 3000
📱 API available at http://localhost:3000/api
📱 API available at http://192.168.1.5:3000/api
🌐 Server listening on all interfaces (0.0.0.0:3000)
```

### Step 3: Keep This Terminal Open
The server must stay running for the app to work!

## 📱 Start Frontend App

### In a NEW Terminal Window:
```bash
cd SweetMoments
npx expo start --clear
```

## ✅ Verify Connection

1. **Test Backend:** Open `http://192.168.1.5:3000/api/health` in browser
2. **Test Products:** Open `http://192.168.1.5:3000/api/products` in browser
3. **Check App:** Products should load in your Expo app

## 🔧 If Products Don't Load

1. Make sure backend server is running (Step 2)
2. Restart Expo app: `npx expo start --clear`
3. Check firewall allows port 3000
4. Verify phone/emulator is on same Wi-Fi network

## 📝 Your Configuration

- **Backend URL:** http://192.168.1.5:3000/api
- **Your IP:** 192.168.1.5
- **Port:** 3000

