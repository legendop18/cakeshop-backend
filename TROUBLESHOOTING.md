# Troubleshooting Network Errors

## Backend Server Status

✅ **Server is running** on port 3000
✅ **API is accessible** at `http://192.168.1.5:3000/api`
✅ **Products endpoint working** - 8 products seeded

## Common Issues & Solutions

### 1. Network Error in App

**Problem:** App shows "Network Error" when trying to load products

**Solutions:**

#### A. Restart Expo App

```bash
# Stop current Expo server (Ctrl+C)
# Then restart with cache clear
cd SweetMoments
npx expo start --clear
```

#### B. Check Firewall

Windows Firewall might be blocking port 3000:

1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Firewall"
3. Add Node.js or allow port 3000

#### C. Verify Network Connection

- Make sure your phone/emulator is on the **same Wi-Fi network** as your computer
- Try accessing `http://192.168.1.5:3000/api/health` from your phone's browser

#### D. Check Backend Server

Make sure the backend server is running:

```bash
cd backend
npm run dev
```

You should see:

```
🚀 Server running on port 3000
📱 API available at http://localhost:3000/api
📱 API available at http://192.168.1.5:3000/api
```

### 2. MongoDB Connection Error

**Problem:** Backend shows "MongoDB connection error"

**Solutions:**

#### Option A: Install MongoDB Locally

1. Download from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. Default connection: `mongodb://localhost:27017/sweetmoments`

#### Option B: Use MongoDB Atlas (Cloud - Free)

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `backend/.env`

### 3. IP Address Changed

If your IP address changes, update:

1. `SweetMoments/lib/api.ts` - Update `API_BASE_URL`
2. Find your new IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)

### 4. Test Connection

Test if the API is accessible:

**From computer:**

```bash
curl http://192.168.1.5:3000/api/health
curl http://192.168.1.5:3000/api/products
```

**From phone browser:**
Open: `http://192.168.1.5:3000/api/health`

If this works, the API is accessible and the issue is with the app connection.

### 5. Quick Fix Checklist

- [ ] Backend server is running (`npm run dev` in backend folder)
- [ ] MongoDB is running or using Atlas
- [ ] Firewall allows port 3000
- [ ] Phone/emulator on same Wi-Fi network
- [ ] API URL in frontend matches your IP (192.168.1.5)
- [ ] Restarted Expo app with `--clear` flag

## Current Configuration

- **Your IP Address:** 192.168.1.5
- **Backend Port:** 3000
- **API Base URL:** http://192.168.1.5:3000/api
- **Server Status:** ✅ Running
- **Database:** ✅ Connected (8 products seeded)

## Still Having Issues?

1. Check backend server logs for errors
2. Verify MongoDB connection
3. Test API endpoints directly in browser
4. Check Windows Firewall settings
5. Ensure both devices are on the same network
