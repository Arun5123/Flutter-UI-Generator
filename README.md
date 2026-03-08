# Mobile App (React Native/Expo)

This is the mobile application built with React Native and Expo, part of the Flutter UI Generator monorepo.

        npm install
        npx expo start

## 📱 Overview

A cross-platform mobile application built with Expo (SDK 54) and React Native that supports iOS, Android, and Web platforms.

## 🔧 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager
- **Expo CLI** (`npm install -g @expo/cli`)
- For iOS development:
  - macOS with Xcode installed
  - CocoaPods (`sudo gem install cocoapods`)
- For Android development:
  - Android Studio with Android SDK
  - Android Emulator configured

## 📦 Installation

1. Navigate to the mobile app directory:
   ```bash
   cd apps/mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Apply patches (automatically runs after install):
   ```bash
   npm run postinstall
   ```

## 🚀 Running the App

### Development Mode

Start the Expo development server:
```bash
npx expo start
```

This will open the Expo DevTools where you can:
- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Press `w` to open in web browser
- Scan the QR code with Expo Go app on your physical device

### Platform-Specific Commands

**iOS:**
```bash
npx expo start --ios
```

**Android:**
```bash
npx expo start --android
```

**Web:**
```bash
npx expo start --web
```

### Running with Expo Go

1. Install **Expo Go** app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the dev server:
   ```bash
   npx expo start
   ```

3. Scan the QR code shown in the terminal with your phone camera (iOS) or Expo Go app (Android)

## 🏗️ Building

### Development Build

```bash
eas build --profile development --platform ios
eas build --profile development --platform android
```

### Preview Build

```bash
eas build --profile preview --platform ios
eas build --profile preview --platform android
```

### Production Build

```bash
eas build --profile production --platform ios
eas build --profile production --platform android
```

## 📜 Available Scripts

- `npm run postinstall` - Applies patches to dependencies using patch-package

## 🛠️ Tech Stack

- **Framework:** Expo SDK 54, React Native 0.81
- **UI Libraries:** 
  - Expo components (Camera, Image Picker, Location, etc.)
  - Lucide React Native (icons)
  - Moti (animations)
  - React Native Reanimated
  - React Native Gesture Handler
- **Navigation:** Expo Router 6
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **Forms & Validation:** Yup, Zod
- **Styling:** Tailwind CSS (via NativeWind/Tailwind config)
- **Maps:** React Native Maps
- **3D Graphics:** Three.js with Expo Three & Expo GL
- **Notifications:** Expo Notifications
- **Storage:** Async Storage, Expo Secure Store
- **In-App Purchases:** React Native Purchases

## 📁 Project Structure

```
apps/mobile/
├── src/               # Source code
│   ├── app/          # Expo Router app directory
│   ├── components/   # Reusable components
│   └── utils/        # Utility functions
├── assets/           # Images, fonts, and other static files
├── patches/          # Package patches
├── polyfills/        # Platform-specific polyfills
│   ├── native/      # Native-specific polyfills
│   ├── web/         # Web-specific polyfills
│   └── shared/      # Shared polyfills
├── __create/         # Build and error handling utilities
├── App.tsx          # Main app entry (native)
├── App.web.tsx      # Web-specific app entry
├── app.json         # Expo configuration
├── eas.json         # EAS Build configuration
└── package.json     # Dependencies and scripts
```

## 🔄 Updates

This app uses Expo Updates for OTA (Over-The-Air) updates. Updates are automatically downloaded when the app is opened.

## 🐛 Troubleshooting

### Clear Cache and Restart

```bash
npx expo start --clear
```

### Reset Metro Bundler

```bash
npx expo start --reset-cache
```

### Rebuild Node Modules

```bash
rm -rf node_modules
npm install
```

### iOS Specific Issues

```bash
cd ios
pod install
cd ..
```

## 📄 License

Private project

## 🔗 Related

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
