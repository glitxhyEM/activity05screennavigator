---
name: expo-navigation-expert
description: Expert guidelines for React Navigation and shadcn-inspired UI design in Expo. Activate this when building screens, configuring navigators, or implementing modern, accessible UI components.
---

# Expo Navigation & shadcn UI Expert Skill

This skill provides a unified set of rules for navigation and premium UI design, blending React Navigation best practices with the clean, modern aesthetic of shadcn/ui.

## 1. Design Identity (shadcn-inspired)
Follow these principles to ensure a premium, minimalist look:
- **Aesthetic**: Use a "Zinc/Slate" neutral palette. High contrast backgrounds with thin (1px) borders instead of heavy shadows.
- **Typography**: Prioritize Inter or a clean system sans-serif. Use font weight (Medium/Semibold) for hierarchy rather than excessive font sizes.
- **Spacing**: Stick to an 8pt grid with generous padding. Use 8px (`md`) or 12px (`lg`) corner radiuses consistently.
- **Muted Elements**: Use "muted-foreground" (soft grays) for secondary information to maintain a clean visual hierarchy.

## 2. Component Architecture
- **Ownership**: Components should be project-owned. Place base primitives in `components/ui/` (e.g., `Button.js`, `Input.js`).
- **Composition**: Use a sub-component pattern for complex units (e.g., `Card.Header`, `Card.Content`) to keep them flexible.
- **Prop Logic**: Maintain a consistent API with `variant` (primary, secondary, outline, ghost) and `size` (sm, md, lg) props.

## 3. Navigation Best Practices
- **Route Names**: Use descriptive, PascalCase names for routes in `App.js`.
- **Options Management**: Centralize styling in the Navigator configuration to keep screen files clean.
- **Transition Quality**: Use `react-native-reanimated` for smooth, spring-based transitions between states.

## 4. Accessibility & Interaction
- **Tap Targets**: Ensure all buttons and links have a minimum 44x44 point hit area.
- **Semantic Roles**: Always include `accessibilityRole` and `accessibilityLabel` for interactive elements.
- **Feedback**: Use `expo-haptics` (subtle light impacts) for button presses to add a tactile, premium layer.

## 5. Common Code Patterns

### shadcn-style Button Primitive
```javascript
export const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
  // Use NativeWind or StyleSheet for these variants
  return (
    <TouchableOpacity 
      style={[styles.base, styles[variant], styles[size]]} 
      accessibilityRole="button"
      {...props}
    >
      <Text style={styles[`${variant}Text`]}>{children}</Text>
    </TouchableOpacity>
  );
};
```

### Navigating with Parameters
```javascript
navigation.navigate('Details', {
  id: item.id,
  title: item.title,
});
```
