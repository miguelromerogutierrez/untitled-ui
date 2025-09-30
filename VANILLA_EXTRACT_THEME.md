# Vanilla Extract Theme System Documentation

## Overview

The Vanilla Extract theme system provides build-time CSS theming using `@vanilla-extract/css`. It complements the runtime ThemeProvider system by offering zero-runtime-cost theming through CSS custom properties generated at build time.

## Table of Contents

- [Quick Start](#quick-start)
- [Core Concepts](#core-concepts)
- [Theme Contract](#theme-contract)
- [Creating Themes](#creating-themes)
- [Using Theme Variables](#using-theme-variables)
- [Utilities and Helpers](#utilities-and-helpers)
- [Advanced Usage](#advanced-usage)
- [Extension Guidelines](#extension-guidelines)
- [Integration with Runtime Theme](#integration-with-runtime-theme)
- [Best Practices](#best-practices)

## Quick Start

### 1. Apply Theme to Your App

```tsx
import { defaultTheme } from 'untitled-ui-react-components/VanillaExtract';

function App() {
  return (
    <div className={defaultTheme}>
      <YourComponents />
    </div>
  );
}
```

### 2. Use Theme Variables in *.css.ts Files

```ts
import { vars } from 'untitled-ui-react-components/VanillaExtract';
import { style } from '@vanilla-extract/css';

export const buttonStyle = style({
  backgroundColor: vars.colors.primary[600],
  padding: `${vars.spacing[2]} ${vars.spacing[4]}`,
  fontSize: vars.typography.fontSizes.base,
  color: vars.colors.gray[50],
});
```

### 3. Create Theme-Aware Components

```tsx
import { buttonStyle } from './Button.css';

export function Button({ children }) {
  return <button className={buttonStyle}>{children}</button>;
}
```

## Core Concepts

### Theme Contract

The theme contract defines the structure and available variables using `createThemeContract`:

```ts
import { createThemeContract } from '@vanilla-extract/css';

export const themeContract = createThemeContract({
  colors: {
    primary: {
      50: '',
      100: '',
      // ... up to 900
    },
    // ... other color scales
  },
  spacing: {
    0: '',
    1: '',
    // ... spacing values
  },
  typography: {
    fontSizes: {
      xs: '',
      sm: '',
      // ... font sizes
    },
    // ... other typography properties
  },
});
```

### Theme Implementation

Themes are created using `createTheme` with the contract:

```ts
import { createTheme } from '@vanilla-extract/css';

export const defaultTheme = createTheme(themeContract, {
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      // ... actual color values
    },
    // ... other implementations
  },
  // ... spacing and typography implementations
});
```

## Theme Contract

### Color Structure

The theme contract defines semantic color scales:

```ts
const colorScaleContract = {
  50: '',
  100: '',
  200: '',
  300: '',
  400: '',
  500: '',  // Base color
  600: '',
  700: '',
  800: '',
  900: '',  // Darkest
};
```

Available color scales:
- `primary` - Main brand colors
- `gray` - Neutral colors
- `success` - Positive states
- `warning` - Cautionary states
- `error` - Negative states

### Spacing Structure

Consistent spacing scale for layout:

```ts
spacing: {
  0: '',    // 0px
  1: '',    // 4px
  2: '',    // 8px
  3: '',    // 12px
  4: '',    // 16px
  5: '',    // 20px
  6: '',    // 24px
  8: '',    // 32px
  10: '',   // 40px
  12: '',   // 48px
  16: '',   // 64px
  20: '',   // 80px
  24: '',   // 96px
  32: '',   // 128px
  40: '',   // 160px
  48: '',   // 192px
  56: '',   // 224px
  64: '',   // 256px
}
```

### Typography Structure

Typography properties for consistent text styling:

```ts
typography: {
  fontSizes: {
    xs: '',     // 12px
    sm: '',     // 14px
    base: '',   // 16px
    lg: '',     // 18px
    xl: '',     // 20px
    '2xl': '',  // 24px
    // ... up to 9xl (128px)
  },
  fontWeights: {
    thin: '',        // 100
    extralight: '',  // 200
    light: '',       // 300
    normal: '',      // 400
    medium: '',      // 500
    semibold: '',    // 600
    bold: '',        // 700
    extrabold: '',   // 800
    black: '',       // 900
  },
  lineHeights: {
    none: '',     // 1
    tight: '',    // 1.25
    snug: '',     // 1.375
    normal: '',   // 1.5
    relaxed: '',  // 1.625
    loose: '',    // 2
  },
  fontFamilies: {
    sans: '',  // 'Inter, system-ui, sans-serif'
    mono: '',  // 'Fira Code, Monaco, Consolas, monospace'
  },
}
```

## Creating Themes

### Default Theme

The default theme uses existing design tokens:

```ts
import { createTheme } from '@vanilla-extract/css';
import { themeContract } from './contract.css';
import { colors, spacing, fontSizes } from '@/tokens';

export const defaultTheme = createTheme(themeContract, {
  colors: {
    primary: {
      25: colors.primary[25],
      50: colors.primary[50],
      // ... map all color values
    },
    // ... other color scales
  },
  spacing: {
    0: spacing[0],
    1: spacing[1],
    // ... map all spacing values
  },
  typography: {
    fontSizes: {
      xs: fontSizes.xs,
      sm: fontSizes.sm,
      // ... map all font sizes
    },
    // ... other typography properties
  },
});
```

### Custom Themes

Create additional themes by extending or overriding the contract:

```ts
export const darkTheme = createTheme(themeContract, {
  colors: {
    primary: {
      25: '#0a0a23',
      50: '#0f0f3a',
      100: '#1a1a4e',
      // ... dark theme colors
    },
    gray: {
      25: '#0f0f0f',
      50: '#1a1a1a',
      100: '#2d2d2d',
      // ... dark theme grays
    },
    // ... other color overrides
  },
  // Spacing and typography usually remain the same
  spacing: {
    // ... same as default theme
  },
  typography: {
    // ... same as default theme
  },
});
```

### Theme Registry

Organize themes in a registry for easy management:

```ts
export const themes = {
  default: defaultTheme,
  dark: darkTheme,
  // Add more themes here
} as const;

export type ThemeName = keyof typeof themes;
```

## Using Theme Variables

### Direct Variable Access

Use the `vars` object for convenient access:

```ts
import { vars } from '@/theme/vanilla-extract/utils';
import { style } from '@vanilla-extract/css';

export const cardStyle = style({
  backgroundColor: vars.colors.gray[50],
  border: `1px solid ${vars.colors.gray[200]}`,
  borderRadius: '8px',
  padding: vars.spacing[6],
  fontSize: vars.typography.fontSizes.base,
  fontFamily: vars.typography.fontFamilies.sans,
});
```

### Path-Based Access

Use `getThemeVar` for dynamic path access:

```ts
import { getThemeVar } from '@/theme/vanilla-extract/utils';

export const dynamicStyle = style({
  backgroundColor: getThemeVar('colors.primary.600'),
  padding: getThemeVar('spacing.4'),
});
```

### Type-Safe Access

Use `getThemeVarSafe` for compile-time path validation:

```ts
import { getThemeVarSafe } from '@/theme/vanilla-extract/utils';

export const safeStyle = style({
  color: getThemeVarSafe('colors.primary.600'), // ✅ Type-safe
  // color: getThemeVarSafe('colors.invalid.600'), // ❌ TypeScript error
});
```

## Utilities and Helpers

### Color Variants

Create consistent color variants:

```ts
import { createColorVariants } from '@/theme/vanilla-extract/utils';
import { styleVariants } from '@vanilla-extract/css';

export const buttonVariants = styleVariants(createColorVariants({
  primary: {
    backgroundColor: 'colors.primary.600',
    color: 'colors.gray.50',
    borderColor: 'colors.primary.600',
  },
  secondary: {
    backgroundColor: 'colors.gray.100',
    color: 'colors.gray.900',
    borderColor: 'colors.gray.300',
  },
  success: {
    backgroundColor: 'colors.success.600',
    color: 'colors.gray.50',
    borderColor: 'colors.success.600',
  },
}));
```

### Responsive Spacing

Create responsive spacing utilities:

```ts
import { createResponsiveSpacing } from '@/theme/vanilla-extract/utils';

const responsivePadding = createResponsiveSpacing({
  mobile: 'spacing.4',
  tablet: 'spacing.6',
  desktop: 'spacing.8',
});

export const responsiveContainer = style({
  padding: responsivePadding.mobile,
  '@media': {
    '(min-width: 768px)': {
      padding: responsivePadding.tablet,
    },
    '(min-width: 1024px)': {
      padding: responsivePadding.desktop,
    },
  },
});
```

### Media Queries

Use theme-consistent breakpoints:

```ts
import { createMediaQuery, breakpoints } from '@/theme/vanilla-extract/utils';

export const responsiveText = style({
  fontSize: vars.typography.fontSizes.sm,
  '@media': {
    [createMediaQuery('md')]: {
      fontSize: vars.typography.fontSizes.base,
    },
    [createMediaQuery('lg')]: {
      fontSize: vars.typography.fontSizes.lg,
    },
  },
});
```

## Advanced Usage

### Component State Variants

Create state-aware components:

```ts
import { style } from '@vanilla-extract/css';
import { vars } from '@/theme/vanilla-extract/utils';

export const buttonBase = style({
  backgroundColor: vars.colors.primary[600],
  color: vars.colors.gray[50],
  border: `1px solid ${vars.colors.primary[600]}`,
  transition: 'all 0.2s ease',
  
  ':hover': {
    backgroundColor: vars.colors.primary[700],
    borderColor: vars.colors.primary[700],
  },
  
  ':active': {
    backgroundColor: vars.colors.primary[800],
    borderColor: vars.colors.primary[800],
  },
  
  ':disabled': {
    backgroundColor: vars.colors.gray[300],
    borderColor: vars.colors.gray[300],
    color: vars.colors.gray[500],
    cursor: 'not-allowed',
  },
});
```

### Complex Selectors

Use theme variables with complex selectors:

```ts
export const listItem = style({
  padding: vars.spacing[3],
  borderBottom: `1px solid ${vars.colors.gray[200]}`,
  
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
    '&[data-selected="true"]': {
      backgroundColor: vars.colors.primary[50],
      borderColor: vars.colors.primary[200],
    },
    '&:hover:not([data-selected="true"])': {
      backgroundColor: vars.colors.gray[50],
    },
  },
});
```

### Theme-Aware Animations

Create animations using theme values:

```ts
import { keyframes } from '@vanilla-extract/css';

const fadeIn = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-4px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
});

export const animatedCard = style({
  backgroundColor: vars.colors.gray[50],
  border: `1px solid ${vars.colors.gray[200]}`,
  borderRadius: '8px',
  padding: vars.spacing[6],
  animation: `${fadeIn} 0.3s ease-out`,
});
```

## Extension Guidelines

### Adding New Color Scales

1. **Extend the contract:**

```ts
export const extendedContract = createThemeContract({
  ...themeContract,
  colors: {
    ...themeContract.colors,
    info: colorScaleContract,      // New color scale
    brand: colorScaleContract,     // Another new scale
  },
});
```

2. **Implement in themes:**

```ts
export const extendedTheme = createTheme(extendedContract, {
  ...defaultThemeValues,
  colors: {
    ...defaultThemeValues.colors,
    info: {
      25: '#f0f9ff',
      50: '#e0f2fe',
      // ... info color values
    },
    brand: {
      25: '#fef7ed',
      50: '#fed7aa',
      // ... brand color values
    },
  },
});
```

3. **Update utilities:**

```ts
export const extendedVars = {
  ...vars,
  colors: {
    ...vars.colors,
    info: {
      25: extendedContract.colors.info[25],
      50: extendedContract.colors.info[50],
      // ... map all info colors
    },
  },
};
```

### Adding New Theme Sections

1. **Define contract section:**

```ts
export const contractWithShadows = createThemeContract({
  ...themeContract,
  shadows: {
    sm: '',
    md: '',
    lg: '',
    xl: '',
    '2xl': '',
  },
  borderRadius: {
    none: '',
    sm: '',
    md: '',
    lg: '',
    xl: '',
    full: '',
  },
});
```

2. **Implement in themes:**

```ts
export const themeWithExtensions = createTheme(contractWithShadows, {
  ...defaultThemeValues,
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },
  borderRadius: {
    none: '0px',
    sm: '2px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    full: '9999px',
  },
});
```

3. **Add utility access:**

```ts
export const extendedVars = {
  ...vars,
  shadows: {
    sm: contractWithShadows.shadows.sm,
    md: contractWithShadows.shadows.md,
    // ... map all shadows
  },
  borderRadius: {
    none: contractWithShadows.borderRadius.none,
    sm: contractWithShadows.borderRadius.sm,
    // ... map all border radius values
  },
};
```

### Creating Theme Variants

Create theme variants for different contexts:

```ts
// High contrast theme
export const highContrastTheme = createTheme(themeContract, {
  colors: {
    primary: {
      // High contrast primary colors
      600: '#000000',
      700: '#000000',
      // ...
    },
    gray: {
      // High contrast grays
      50: '#ffffff',
      900: '#000000',
      // ...
    },
    // ... other high contrast colors
  },
  // Same spacing and typography
  spacing: defaultThemeValues.spacing,
  typography: defaultThemeValues.typography,
});

// Compact theme with reduced spacing
export const compactTheme = createTheme(themeContract, {
  colors: defaultThemeValues.colors,
  spacing: {
    // Reduced spacing values
    0: '0px',
    1: '2px',   // Reduced from 4px
    2: '4px',   // Reduced from 8px
    3: '6px',   // Reduced from 12px
    4: '8px',   // Reduced from 16px
    // ... other reduced spacing
  },
  typography: defaultThemeValues.typography,
});
```

## Integration with Runtime Theme

### Coordination with ThemeProvider

Both systems can work together:

```tsx
import { ThemeProvider } from '@/theme';
import { defaultTheme as vanillaTheme } from '@/theme/vanilla-extract/themes.css';

function App() {
  return (
    <div className={vanillaTheme}>
      <ThemeProvider>
        <YourComponents />
      </ThemeProvider>
    </div>
  );
}
```

### When to Use Each System

**Use Vanilla Extract themes for:**
- Static styling that doesn't change
- Performance-critical components
- Build-time optimizations
- Complex CSS that benefits from zero runtime cost

**Use Runtime themes for:**
- Dynamic theme switching
- User preference based theming
- Component-level theme overrides
- Runtime style calculations

### Shared Design Tokens

Both systems can share the same design tokens:

```ts
// src/theme/default/tokens/colors.css.ts
export const colors = {
  primary: {
    600: '#7F56D9',
    // ... other colors
  },
};

// vanilla-extract/themes.css.ts
export const defaultTheme = createTheme(themeContract, {
  colors: {
    primary: colors.primary, // Shared tokens
  },
});

// theme/default.ts
export const defaultRuntimeTheme = {
  colors: {
    primary: colors.primary, // Same shared tokens
  },
};
```

## Best Practices

### 1. Theme Organization

```ts
// ✅ Good: Organized theme structure
src/theme/vanilla-extract/
├── contract.css.ts      # Theme contract definition
├── themes.css.ts        # Theme implementations
├── utils.ts            # Utilities and helpers
└── index.ts            # Public API

// ❌ Avoid: Mixed concerns
src/styles/
├── theme-and-components.css.ts  # Mixed theme and component styles
```

### 2. Variable Naming

```ts
// ✅ Good: Semantic color usage
export const button = style({
  backgroundColor: vars.colors.primary[600],  // Semantic
  color: vars.colors.gray[50],               // Semantic
});

// ❌ Avoid: Direct color references
export const button = style({
  backgroundColor: '#7F56D9',  // Hard-coded
  color: '#F9FAFB',          // Hard-coded
});
```

### 3. Component Styling

```ts
// ✅ Good: Theme-aware component
export const card = style({
  backgroundColor: vars.colors.gray[50],
  border: `1px solid ${vars.colors.gray[200]}`,
  borderRadius: '8px',
  padding: vars.spacing[6],
  
  ':hover': {
    backgroundColor: vars.colors.gray[100],
    borderColor: vars.colors.gray[300],
  },
});

// ❌ Avoid: Hard-coded values
export const card = style({
  backgroundColor: '#F9FAFB',
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  padding: '24px',
});
```

### 4. Performance Optimization

```ts
// ✅ Good: Use vars object for frequent access
import { vars } from '@/theme/vanilla-extract/utils';

export const styles = {
  primary: vars.colors.primary[600],
  secondary: vars.colors.gray[600],
  spacing: vars.spacing[4],
};

// ❌ Avoid: Repeated function calls
export const styles = {
  primary: getThemeVar('colors.primary.600'),
  secondary: getThemeVar('colors.gray.600'),
  spacing: getThemeVar('spacing.4'),
};
```

### 5. Type Safety

```ts
// ✅ Good: Use type-safe utilities
import { getThemeVarSafe, type ThemeVarPath } from '@/theme/vanilla-extract/utils';

function createButtonStyle(colorPath: ThemeVarPath) {
  return style({
    backgroundColor: getThemeVarSafe(colorPath), // Type-safe
  });
}

// ❌ Avoid: Untyped path access
function createButtonStyle(colorPath: string) {
  return style({
    backgroundColor: getThemeVar(colorPath), // Not type-safe
  });
}
```

### 6. Documentation

```ts
// ✅ Good: Well-documented theme extensions
/**
 * Extended theme contract with additional semantic colors
 * 
 * Adds info and brand color scales for enhanced design flexibility.
 * These colors should be used for:
 * - info: Informational messages and neutral calls-to-action
 * - brand: Specific brand elements and marketing materials
 */
export const extendedContract = createThemeContract({
  // ... contract definition
});
```

This documentation provides comprehensive guidance for using and extending the Vanilla Extract theme system, ensuring developers can effectively leverage build-time theming for optimal performance and maintainability.