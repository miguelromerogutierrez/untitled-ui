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
      25: colors.primary[25],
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
      25: colors.gray[25],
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
      25: colors.success[25],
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
      25: colors.warning[25],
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
      25: colors.error[25],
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
    // Secondary colors
    blueGray: {
      25: colors.blueGray[25],
      50: colors.blueGray[50],
      100: colors.blueGray[100],
      200: colors.blueGray[200],
      300: colors.blueGray[300],
      400: colors.blueGray[400],
      500: colors.blueGray[500],
      600: colors.blueGray[600],
      700: colors.blueGray[700],
      800: colors.blueGray[800],
      900: colors.blueGray[900],
    },
    blueLight: {
      25: colors.blueLight[25],
      50: colors.blueLight[50],
      100: colors.blueLight[100],
      200: colors.blueLight[200],
      300: colors.blueLight[300],
      400: colors.blueLight[400],
      500: colors.blueLight[500],
      600: colors.blueLight[600],
      700: colors.blueLight[700],
      800: colors.blueLight[800],
      900: colors.blueLight[900],
    },
    blue: {
      25: colors.blue[25],
      50: colors.blue[50],
      100: colors.blue[100],
      200: colors.blue[200],
      300: colors.blue[300],
      400: colors.blue[400],
      500: colors.blue[500],
      600: colors.blue[600],
      700: colors.blue[700],
      800: colors.blue[800],
      900: colors.blue[900],
    },
    indigo: {
      25: colors.indigo[25],
      50: colors.indigo[50],
      100: colors.indigo[100],
      200: colors.indigo[200],
      300: colors.indigo[300],
      400: colors.indigo[400],
      500: colors.indigo[500],
      600: colors.indigo[600],
      700: colors.indigo[700],
      800: colors.indigo[800],
      900: colors.indigo[900],
    },
    purple: {
      25: colors.purple[25],
      50: colors.purple[50],
      100: colors.purple[100],
      200: colors.purple[200],
      300: colors.purple[300],
      400: colors.purple[400],
      500: colors.purple[500],
      600: colors.purple[600],
      700: colors.purple[700],
      800: colors.purple[800],
      900: colors.purple[900],
    },
    pink: {
      25: colors.pink[25],
      50: colors.pink[50],
      100: colors.pink[100],
      200: colors.pink[200],
      300: colors.pink[300],
      400: colors.pink[400],
      500: colors.pink[500],
      600: colors.pink[600],
      700: colors.pink[700],
      800: colors.pink[800],
      900: colors.pink[900],
    },
    rose: {
      25: colors.rose[25],
      50: colors.rose[50],
      100: colors.rose[100],
      200: colors.rose[200],
      300: colors.rose[300],
      400: colors.rose[400],
      500: colors.rose[500],
      600: colors.rose[600],
      700: colors.rose[700],
      800: colors.rose[800],
      900: colors.rose[900],
    },
    orange: {
      25: colors.orange[25],
      50: colors.orange[50],
      100: colors.orange[100],
      200: colors.orange[200],
      300: colors.orange[300],
      400: colors.orange[400],
      500: colors.orange[500],
      600: colors.orange[600],
      700: colors.orange[700],
      800: colors.orange[800],
      900: colors.orange[900],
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
  shadows: {
    xs: '0px 1px 2px rgba(10, 13, 18, 0.05)',
    sm: '0px 1px 3px rgba(10, 13, 18, 0.1), 0px 1px 2px rgba(10, 13, 18, 0.06)',
    md: '0px 4px 6px rgba(10, 13, 18, 0.1), 0px 2px 4px rgba(10, 13, 18, 0.06)',
    lg: '0px 10px 15px rgba(10, 13, 18, 0.1), 0px 4px 6px rgba(10, 13, 18, 0.05)',
    xl: '0px 20px 25px rgba(10, 13, 18, 0.1), 0px 8px 10px rgba(10, 13, 18, 0.04)',
    '2xl': '0px 25px 50px rgba(10, 13, 18, 0.25)',
    '3xl': '0px 35px 60px rgba(10, 13, 18, 0.3)',
    error: '0 0 0 2px rgba(253, 162, 155, 0.2)',
    focus: '0 0 0 2px rgba(127, 86, 217, 0.2)',
  }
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