# React Native Spotlight Tour Demo

This is a proof-of-concept React Native application demonstrating the [`react-native-spotlight-tour`](https://github.com/stackbuilders/react-native-spotlight-tour) library.

## About react-native-spotlight-tour

`react-native-spotlight-tour` is a library that provides interactive guided tours for React Native applications. It highlights UI elements and displays helpful information to guide users through app features, making it ideal for onboarding experiences and feature discovery.

## Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Prerequisites

- Node.js ≥ 20
- React Native development environment
- iOS (Xcode, CocoaPods) and/or Android (Android Studio, gradle)

### Installation

Install dependencies:

```sh
npm install
```

For iOS, install CocoaPods:

```sh
bundle install && bundle exec pod install
```

### Running the Demo

**Start Metro (JavaScript bundler):**

```sh
npm start
```

**In another terminal, run on Android:**

```sh
npm run android
```

**Or run on iOS:**

```sh
npm run ios
```

## Project Structure

- `App.tsx` - Main app component with React Navigation setup
- `package.json` - Project dependencies including `react-native-spotlight-tour`
- `android/` - Android native configuration
- `ios/` - iOS native configuration

## Features Demonstrated

This demo showcases:
- Integration with React Navigation (Bottom Tabs)
- Spotlight tour setup for onboarding
- Multiple spotlight highlights
- Custom styling and positioning

## Key Dependencies

- **react-native-spotlight-tour** - Spotlight tour library
- **@react-navigation/native** - Navigation framework
- **@react-navigation/bottom-tabs** - Bottom tab navigation
- **react-native-svg** - SVG support
- **react-native-gesture-handler** - Gesture handling
- **react-native-screens** - Native screen management

## Scripts

```sh
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint code
npm lint
```

## Resources

- [react-native-spotlight-tour GitHub](https://github.com/xcarpentier/react-native-spotlight-tour)
- [React Native Documentation](https://reactnative.dev)
- [React Navigation Documentation](https://reactnavigation.org)
