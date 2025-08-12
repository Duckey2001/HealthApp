# HealthApp Build Instructions

## ✅ Current Status
- **Web App**: ✅ RUNNING on http://localhost:8080/ and http://localhost:8081/
- **Mobile App**: ✅ Expo development server can be started

## Web App (Already Working!)
Your web app is successfully running on:
- http://localhost:8080/
- http://localhost:8081/

To start the web app:
```bash
npm run dev
```

## Mobile App - Android Build Options

Since this is a **React Native/Expo app** (not Java), you need an **APK file** instead of a JAR file.

### Option 1: Expo Development Build (Recommended for testing)
```bash
cd mobile
npx expo start
```
Then scan the QR code with the Expo Go app on your Android device.

### Option 2: EAS Build (Production APK)
Requires free Expo account:
```bash
cd mobile
npx eas login
npx eas build --platform android --profile preview
```

### Option 3: Local Android Studio Build
1. Install Android Studio
2. Set up Android SDK
3. Run:
```bash
cd mobile
npx expo run:android
```

### Option 4: Expo Application Services (Free)
1. Create account at expo.dev
2. Login with: `npx eas login`
3. Build: `npx eas build --platform android`

## Important Notes
- ❌ **JAR files are for Java applications** - this won't work for React Native
- ✅ **APK files are for Android applications** - this is what you need
- ✅ **Web app is already working** - just open http://localhost:8080/

## Project Structure
- `client/` - React web app (TypeScript/Vite)
- `mobile/` - React Native app (Expo)
- `server/` - Node.js backend
- `shared/` - Shared utilities

## Quick Start Both Apps
```bash
# Start web app
npm run dev

# Start mobile app (in another terminal)
cd mobile && npx expo start
```
