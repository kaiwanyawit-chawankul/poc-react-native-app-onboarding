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

## Onboarding Implementation

The spotlight tour onboarding implementation is located in `App.tsx`. This file contains:
- Spotlight tour configuration and state management
- UI elements wrapped with spotlight highlights
- Tour flow logic and navigation integration

Check `App.tsx` to see how to integrate `react-native-spotlight-tour` into your React Native application.

### How the Spotlight Tour Works

The tour implementation follows these key steps:

**Step 1: Import Components**
```tsx
import { AttachStep, SpotlightTourProvider, TourBox, TourStep } from 'react-native-spotlight-tour';
```
- `SpotlightTourProvider`: Wraps your screen with tour functionality
- `AttachStep`: Marks elements to be highlighted
- `TourBox`: Displays the tour step content
- `TourStep`: Defines each tour step structure

**Step 2: Define Tour Steps**
Create an array of `TourStep` objects, each containing:
- A `render` function that returns the step UI using `TourStepRenderer`
- A title describing what the user is looking at
- Content with helpful instructions
- Navigation buttons (back/next)

Example:
```tsx
const tourSteps: TourStep[] = [
  {
    render: props => (
      <TourStepRenderer
        title="Profile Avatar"
        content="This is your profile avatar. Tap to change your profile picture."
        nextText="Next"
        hideBack
        props={props}
      />
    ),
  },
  // ... more steps
];
```

**Step 3: Wrap Content with SpotlightTourProvider**
```tsx
<SpotlightTourProvider steps={tourSteps} overlayColor="gray" overlayOpacity={0.5}>
  {({ start }) => (
    // Your screen content
  )}
</SpotlightTourProvider>
```
- `steps`: Your tour steps array
- `overlayColor`: Color of the overlay around highlighted elements
- `overlayOpacity`: Transparency level (0-1)
- `start`: Function to trigger the tour

**Step 4: Add a Button to Start the Tour**
```tsx
<TouchableOpacity style={styles.tourButton} onPress={start}>
  <Text style={styles.tourButtonText}>?</Text>
</TouchableOpacity>
```

**Step 5: Wrap UI Elements with AttachStep**
```tsx
<AttachStep index={0}>
  <View style={styles.profileHeader}>
    <View style={styles.avatar} />
  </View>
</AttachStep>
```
- `index`: Matches the position in the `tourSteps` array (0-based)
- When a tour step is active, its corresponding element is highlighted

**Step 6: Create a TourStepRenderer Helper**
This reusable component standardizes how tour steps are displayed:
```tsx
function TourStepRenderer({ title, content, backText, nextText, hideBack, props }) {
  return (
    <TourBox title={title} backText={backText} nextText={nextText} hideBack={hideBack} {...props}>
      <Text>{content}</Text>
    </TourBox>
  );
}
```

### Tour Flow in the Demo

The Profile screen implements a 6-step tour:
1. Profile Avatar - Introduction to the profile picture
2. Profile Info - Name and email section
3. Bio - User biography section
4. Experience - Professional experience section
5. Skills - Skills section
6. Edit Profile - Edit button

Users can navigate through each step using Previous/Next buttons, and the corresponding UI element is highlighted with a spotlight effect.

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
