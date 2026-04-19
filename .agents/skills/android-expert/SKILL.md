---
name: android-expert
description: Specialized instructions for managing the Android side of Expo/React Native projects, including edge-to-edge UI, Gradle/AGP management, and Play Store requirements.
---

# Android Expert Skill

This skill distills official Google Android best practices (from `android/skills`) and adapts them for the Expo and React Native ecosystem. Use this when configuring the Android-specific parts of the app, handling native permissions, or optimizing the build process.

## 1. Edge-to-Edge UI (Modern Standards)
Following the latest Android guidelines, all apps must support edge-to-edge display:
- **System Bars**: Use `expo-system-ui` to ensure the status and navigation bars are transparent.
- **Inset Management**: Always use `react-native-safe-area-context` (`useSafeAreaInsets`) to avoid overlapping with display cutouts, navigation bars, or keyboards.
- **Keyboard Handling**: Use modern React Native keyboard handling or `KeyboardAvoidingView` to ensure form fields are always accessible.

## 2. Modern Build System (Gradle/AGP)
Keep the Android build pipeline clean and future-proof:
- **Versioning**: Use `expo-build-properties` in `app.json` to control `compileSdkVersion`, `targetSdkVersion`, and `kotlinVersion`.
- **AGP 9 Readiness**: Ensure any native modifications allow for the `namespace` Property in `build.gradle` and favor KSP over kapt for performance.
- **Dependency Hygiene**: Regularly check for deprecated dependencies (like outdated Play Services or older Billing libraries).

## 3. Play Store & Publishing Excellence
- **App Bundles**: Configuration must always prioritize `.aab` (Android App Bundle) generation for optimized delivery.
- **Permissions**: Request only what is strictly necessary. Audit `android.permissions` in `app.json` regularly.
- **Versioning Strategy**: Maintain a strict `versionCode` (monotonically increasing) and `versionName` (semantic) mapping.

## 4. Native Side-Effects via Config Plugins
To maintain a "Managed" flavor and avoid direct `android/` directory drift:
- **Automation**: Do not edit the `android/` folder directly. Instead, implement native changes via **Expo Config Plugins**.
- **Prebuild Reliability**: Ensure that `npx expo prebuild` can always recreate the native directory with the correct configurations.

## Common Android Patterns

### Configuring targetSdkVersion in app.json
```json
{
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "android": {
            "compileSdkVersion": 35,
            "targetSdkVersion": 35,
            "kotlinVersion": "1.9.24"
          }
        }
      ]
    ]
  }
}
```

### Implementing Edge-to-Edge with Safe Area
```javascript
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Screen = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      {/* Content */}
    </View>
  );
};
```
