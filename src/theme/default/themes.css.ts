/**
 * Vanilla Extract Theme Implementations
 * 
 * This file creates concrete themes using createTheme and the theme contract.
 * It transforms our design tokens into CSS custom properties that can be used
 * throughout the project in *.css.ts files.
 */

import { createTheme } from '@vanilla-extract/css';
import { themeContract } from './contract.css';
import { colors } from '@/theme/tokens/colors.css';
import { spacing } from '@/theme/tokens/spacing.css';
import { fontSizes, fontWeights, lineHeights, fontFamilies } from '@/theme/tokens/typography.css';

/**
 * Default Theme Implementation
 * 
 * This theme uses the existing design tokens to create a cohesive default theme.
 * The theme is applied by adding the returned CSS class to an element, making
 * all theme variables available as CSS custom properties within that scope.
 * 
 * Usage:
 * ```ts
 * import { defaultTheme } from '@/theme/vanilla-extract/themes.css';
 * 
 * // Apply to document root
 * document.documentElement.className = defaultTheme;
 * 
 * // Or apply to specific elements
 * // <div className={defaultTheme}>
 * //   Theme variables available here
 * // </div>
 * ```
 */
export const defaultTheme = createTheme(themeContract, {
  colors: {
    primary: {
      50: colors.primary[50],
      100: colors.primary[100],
      200: colors.primary[200],
      300: colors.primary[300],
      400: colors.primary[400],
      500: colors.primary[500],
      600: colors.primary[600],
      700: colors.primary[700],
      800: colors.primary[800],
      900: colors.primary[900],
    },
    gray: {
      50: colors.gray[50],
      100: colors.gray[100],
      200: colors.gray[200],
      300: colors.gray[300],
      400: colors.gray[400],
      500: colors.gray[500],
      600: colors.gray[600],
      700: colors.gray[700],
      800: colors.gray[800],
      900: colors.gray[900],
    },
    success: {
      50: colors.success[50],
      100: colors.success[100],
      200: colors.success[200],
      300: colors.success[300],
      400: colors.success[400],
      500: colors.success[500],
      600: colors.success[600],
      700: colors.success[700],
      800: colors.success[800],
      900: colors.success[900],
    },
    warning: {
      50: colors.warning[50],
      100: colors.warning[100],
      200: colors.warning[200],
      300: colors.warning[300],
      400: colors.warning[400],
      500: colors.warning[500],
      600: colors.warning[600],
      700: colors.warning[700],
      800: colors.warning[800],
      900: colors.warning[900],
    },
    error: {
      50: colors.error[50],
      100: colors.error[100],
      200: colors.error[200],
      300: colors.error[300],
      400: colors.error[400],
      500: colors.error[500],
      600: colors.error[600],
      700: colors.error[700],
      800: colors.error[800],
      900: colors.error[900],
    },
  },
  spacing: {
    0: spacing[0],
    1: spacing[1],
    2: spacing[2],
    3: spacing[3],
    4: spacing[4],
    5: spacing[5],
    6: spacing[6],
    8: spacing[8],
    10: spacing[10],
    12: spacing[12],
    16: spacing[16],
    20: spacing[20],
    24: spacing[24],
    32: spacing[32],
    40: spacing[40],
    48: spacing[48],
    56: spacing[56],
    64: spacing[64],
  },
  typography: {
    fontSizes: {
      xs: fontSizes.xs,
      sm: fontSizes.sm,
      base: fontSizes.base,
      lg: fontSizes.lg,
      xl: fontSizes.xl,
      '2xl': fontSizes['2xl'],
      '3xl': fontSizes['3xl'],
      '4xl': fontSizes['4xl'],
      '5xl': fontSizes['5xl'],
      '6xl': fontSizes['6xl'],
      '7xl': fontSizes['7xl'],
      '8xl': fontSizes['8xl'],
      '9xl': fontSizes['9xl'],
    },
    fontWeights: {
      thin: fontWeights.thin,
      extralight: fontWeights.extralight,
      light: fontWeights.light,
      normal: fontWeights.normal,
      medium: fontWeights.medium,
      semibold: fontWeights.semibold,
      bold: fontWeights.bold,
      extrabold: fontWeights.extrabold,
      black: fontWeights.black,
    },
    lineHeights: {
      none: lineHeights.none,
      tight: lineHeights.tight,
      snug: lineHeights.snug,
      normal: lineHeights.normal,
      relaxed: lineHeights.relaxed,
      loose: lineHeights.loose,
    },
    fontFamilies: {
      sans: fontFamilies.sans.join(', '),
      mono: fontFamilies.mono.join(', '),
    },
  },
});

/**
 * Theme Registry
 * 
 * This object holds all available Vanilla Extract themes. Currently contains only
 * the default theme but can be extended to include additional themes like dark mode,
 * high contrast, or custom branded themes.
 * 
 * Extension Guidelines:
 * To add a new theme:
 * 
 * 1. Create the theme using createTheme:
 * ```ts
 * export const darkTheme = createTheme(themeContract, {
 *   colors: {
 *     primary: {
 *       // Dark theme primary colors
 *       25: '#1a1a2e',
 *       50: '#16213e',
 *       // ... rest of color scale
 *     },
 *     // ... other color scales
 *   },
 *   // ... spacing and typography (usually unchanged)
 * });
 * ```
 * 
 * 2. Add to the themes registry:
 * ```ts
 * export const themes = {
 *   default: defaultTheme,
 *   dark: darkTheme,
 * } as const;
 * ```
 * 
 * 3. Update the ThemeName type:
 * ```ts
 * export type ThemeName = keyof typeof themes; // 'default' | 'dark'
 * ```
 */
export const themes = {
  default: defaultTheme,
} as const;

/**
 * Theme Name Type
 * 
 * Type-safe union of available theme names. This ensures that only valid
 * theme names can be used when switching themes programmatically.
 */
export type ThemeName = keyof typeof themes;

/**
 * Default Theme Class Name
 * 
 * Convenience export for the default theme class name. This is the most
 * commonly used theme and can be applied directly to elements.
 * 
 * @example
 * ```tsx
 * import { defaultThemeClass } from '@/theme/vanilla-extract/themes.css';
 * 
 * function App() {
 *   return (
 *     <div className={defaultThemeClass}>
 *       { // All components here have access to theme variables }
 *     </div>
 *   );
 * }
 * ```
 */
export const defaultThemeClass = defaultTheme;