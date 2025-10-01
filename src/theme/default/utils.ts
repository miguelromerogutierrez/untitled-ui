/**
 * Vanilla Extract Theme Utilities
 * 
 * This module provides utility functions and helpers for working with 
 * Vanilla Extract themes in *.css.ts files. These utilities make it easier
 * to access theme variables and create theme-aware styles.
 */

import { themeContract } from './contract.css';
import type { ThemeContract } from './contract.css';

/**
 * Theme Variable Access Utilities
 * 
 * These utilities provide convenient access to theme variables with proper
 * TypeScript support and runtime safety.
 */

/**
 * Get a theme variable reference
 * 
 * Returns a CSS custom property reference that can be used in styles.
 * This provides type safety and autocomplete for theme variables.
 * 
 * @param path - Dot notation path to the theme variable
 * @returns CSS custom property reference
 * 
 * @example
 * ```ts
 * import { getThemeVar } from '@/theme/vanilla-extract/utils';
 * import { style } from '@vanilla-extract/css';
 * 
 * export const buttonStyle = style({
 *   backgroundColor: getThemeVar('colors.primary.600'),
 *   padding: `${getThemeVar('spacing.2')} ${getThemeVar('spacing.4')}`,
 *   fontSize: getThemeVar('typography.fontSizes.base'),
 * });
 * ```
 */
export function getThemeVar(path: string): string {
  const parts = path.split('.');
  let current: any = themeContract;
  
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      throw new Error(`Theme variable not found at path: ${path}`);
    }
  }
  
  if (typeof current !== 'string') {
    throw new Error(`Theme variable at path "${path}" is not a valid CSS custom property`);
  }
  
  return current;
}

/**
 * Theme variable shortcuts
 * 
 * Pre-defined shortcuts for commonly used theme variables to reduce
 * repetition and improve developer experience.
 */
export const vars = {
  colors: {
    primary: {
      25: themeContract.colors.primary[25],
      50: themeContract.colors.primary[50],
      100: themeContract.colors.primary[100],
      200: themeContract.colors.primary[200],
      300: themeContract.colors.primary[300],
      400: themeContract.colors.primary[400],
      500: themeContract.colors.primary[500],
      600: themeContract.colors.primary[600],
      700: themeContract.colors.primary[700],
      800: themeContract.colors.primary[800],
      900: themeContract.colors.primary[900],
    },
    gray: {
      25: themeContract.colors.gray[25],
      50: themeContract.colors.gray[50],
      100: themeContract.colors.gray[100],
      200: themeContract.colors.gray[200],
      300: themeContract.colors.gray[300],
      400: themeContract.colors.gray[400],
      500: themeContract.colors.gray[500],
      600: themeContract.colors.gray[600],
      700: themeContract.colors.gray[700],
      800: themeContract.colors.gray[800],
      900: themeContract.colors.gray[900],
    },
    success: {
      25: themeContract.colors.success[25],
      50: themeContract.colors.success[50],
      100: themeContract.colors.success[100],
      200: themeContract.colors.success[200],
      300: themeContract.colors.success[300],
      400: themeContract.colors.success[400],
      500: themeContract.colors.success[500],
      600: themeContract.colors.success[600],
      700: themeContract.colors.success[700],
      800: themeContract.colors.success[800],
      900: themeContract.colors.success[900],
    },
    warning: {
      25: themeContract.colors.warning[25],
      50: themeContract.colors.warning[50],
      100: themeContract.colors.warning[100],
      200: themeContract.colors.warning[200],
      300: themeContract.colors.warning[300],
      400: themeContract.colors.warning[400],
      500: themeContract.colors.warning[500],
      600: themeContract.colors.warning[600],
      700: themeContract.colors.warning[700],
      800: themeContract.colors.warning[800],
      900: themeContract.colors.warning[900],
    },
    error: {
      25: themeContract.colors.error[25],
      50: themeContract.colors.error[50],
      100: themeContract.colors.error[100],
      200: themeContract.colors.error[200],
      300: themeContract.colors.error[300],
      400: themeContract.colors.error[400],
      500: themeContract.colors.error[500],
      600: themeContract.colors.error[600],
      700: themeContract.colors.error[700],
      800: themeContract.colors.error[800],
      900: themeContract.colors.error[900],
    },
    blueGray: {
      25: themeContract.colors.blueGray[25],
      50: themeContract.colors.blueGray[50],
      100: themeContract.colors.blueGray[100],
      200: themeContract.colors.blueGray[200],
      300: themeContract.colors.blueGray[300],
      400: themeContract.colors.blueGray[400],
      500: themeContract.colors.blueGray[500],
      600: themeContract.colors.blueGray[600],
      700: themeContract.colors.blueGray[700],
      800: themeContract.colors.blueGray[800],
      900: themeContract.colors.blueGray[900],
    },
    blueLight: {
      25: themeContract.colors.blueLight[25],
      50: themeContract.colors.blueLight[50],
      100: themeContract.colors.blueLight[100],
      200: themeContract.colors.blueLight[200],
      300: themeContract.colors.blueLight[300],
      400: themeContract.colors.blueLight[400],
      500: themeContract.colors.blueLight[500],
      600: themeContract.colors.blueLight[600],
      700: themeContract.colors.blueLight[700],
      800: themeContract.colors.blueLight[800],
      900: themeContract.colors.blueLight[900],
    },
    blue: {
      25: themeContract.colors.blue[25],
      50: themeContract.colors.blue[50],
      100: themeContract.colors.blue[100],
      200: themeContract.colors.blue[200],
      300: themeContract.colors.blue[300],
      400: themeContract.colors.blue[400],
      500: themeContract.colors.blue[500],
      600: themeContract.colors.blue[600],
      700: themeContract.colors.blue[700],
      800: themeContract.colors.blue[800],
      900: themeContract.colors.blue[900],
    },
    indigo: {
      25: themeContract.colors.indigo[25],
      50: themeContract.colors.indigo[50],
      100: themeContract.colors.indigo[100],
      200: themeContract.colors.indigo[200],
      300: themeContract.colors.indigo[300],
      400: themeContract.colors.indigo[400],
      500: themeContract.colors.indigo[500],
      600: themeContract.colors.indigo[600],
      700: themeContract.colors.indigo[700],
      800: themeContract.colors.indigo[800],
      900: themeContract.colors.indigo[900],
    },
    purple: {
      25: themeContract.colors.purple[25],
      50: themeContract.colors.purple[50],
      100: themeContract.colors.purple[100],
      200: themeContract.colors.purple[200],
      300: themeContract.colors.purple[300],
      400: themeContract.colors.purple[400],
      500: themeContract.colors.purple[500],
      600: themeContract.colors.purple[600],
      700: themeContract.colors.purple[700],
      800: themeContract.colors.purple[800],
      900: themeContract.colors.purple[900],
    },
    pink: {
      25: themeContract.colors.pink[25],
      50: themeContract.colors.pink[50],
      100: themeContract.colors.pink[100],
      200: themeContract.colors.pink[200],
      300: themeContract.colors.pink[300],
      400: themeContract.colors.pink[400],
      500: themeContract.colors.pink[500],
      600: themeContract.colors.pink[600],
      700: themeContract.colors.pink[700],
      800: themeContract.colors.pink[800],
      900: themeContract.colors.pink[900],
    },
    rose: {
      25: themeContract.colors.rose[25],
      50: themeContract.colors.rose[50],
      100: themeContract.colors.rose[100],
      200: themeContract.colors.rose[200],
      300: themeContract.colors.rose[300],
      400: themeContract.colors.rose[400],
      500: themeContract.colors.rose[500],
      600: themeContract.colors.rose[600],
      700: themeContract.colors.rose[700],
      800: themeContract.colors.rose[800],
      900: themeContract.colors.rose[900],
    },
    orange: {
      25: themeContract.colors.orange[25],
      50: themeContract.colors.orange[50],
      100: themeContract.colors.orange[100],
      200: themeContract.colors.orange[200],
      300: themeContract.colors.orange[300],
      400: themeContract.colors.orange[400],
      500: themeContract.colors.orange[500],
      600: themeContract.colors.orange[600],
      700: themeContract.colors.orange[700],
      800: themeContract.colors.orange[800],
      900: themeContract.colors.orange[900],
    }
  },
  spacing: {
    0: themeContract.spacing[0],
    1: themeContract.spacing[1],
    2: themeContract.spacing[2],
    3: themeContract.spacing[3],
    4: themeContract.spacing[4],
    5: themeContract.spacing[5],
    6: themeContract.spacing[6],
    8: themeContract.spacing[8],
    10: themeContract.spacing[10],
    12: themeContract.spacing[12],
    16: themeContract.spacing[16],
    20: themeContract.spacing[20],
    24: themeContract.spacing[24],
    32: themeContract.spacing[32],
    40: themeContract.spacing[40],
    48: themeContract.spacing[48],
    56: themeContract.spacing[56],
    64: themeContract.spacing[64],
  },
  typography: {
    fontSizes: {
      xs: themeContract.typography.fontSizes.xs,
      sm: themeContract.typography.fontSizes.sm,
      base: themeContract.typography.fontSizes.base,
      lg: themeContract.typography.fontSizes.lg,
      xl: themeContract.typography.fontSizes.xl,
      '2xl': themeContract.typography.fontSizes['2xl'],
      '3xl': themeContract.typography.fontSizes['3xl'],
      '4xl': themeContract.typography.fontSizes['4xl'],
      '5xl': themeContract.typography.fontSizes['5xl'],
      '6xl': themeContract.typography.fontSizes['6xl'],
      '7xl': themeContract.typography.fontSizes['7xl'],
      '8xl': themeContract.typography.fontSizes['8xl'],
      '9xl': themeContract.typography.fontSizes['9xl'],
    },
    fontWeights: {
      thin: themeContract.typography.fontWeights.thin,
      extralight: themeContract.typography.fontWeights.extralight,
      light: themeContract.typography.fontWeights.light,
      normal: themeContract.typography.fontWeights.normal,
      medium: themeContract.typography.fontWeights.medium,
      semibold: themeContract.typography.fontWeights.semibold,
      bold: themeContract.typography.fontWeights.bold,
      extrabold: themeContract.typography.fontWeights.extrabold,
      black: themeContract.typography.fontWeights.black,
    },
    lineHeights: {
      none: themeContract.typography.lineHeights.none,
      tight: themeContract.typography.lineHeights.tight,
      snug: themeContract.typography.lineHeights.snug,
      normal: themeContract.typography.lineHeights.normal,
      relaxed: themeContract.typography.lineHeights.relaxed,
      loose: themeContract.typography.lineHeights.loose,
    },
    fontFamilies: {
      sans: themeContract.typography.fontFamilies.sans,
      mono: themeContract.typography.fontFamilies.mono,
    },
  },
  shadows: {
    xs: themeContract.shadows.xs,
    sm: themeContract.shadows.sm,
    md: themeContract.shadows.md,
    lg: themeContract.shadows.lg,
    xl: themeContract.shadows.xl,
    '2xl': themeContract.shadows['2xl'],
    '3xl': themeContract.shadows['3xl'],
    error: themeContract.shadows.error,
    focus: themeContract.shadows.focus,
  },
};

/**
 * Create responsive utilities
 * 
 * Helper function to create responsive spacing utilities using theme variables.
 * 
 * @example
 * ```ts
 * import { createResponsiveSpacing } from '@/theme/vanilla-extract/utils';
 * 
 * const responsiveSpacing = createResponsiveSpacing({
 *   sm: 'spacing.2',
 *   md: 'spacing.4', 
 *   lg: 'spacing.6',
 * });
 * ```
 */
export function createResponsiveSpacing(config: Record<string, string>) {
  const result: Record<string, string> = {};
  
  for (const [key, value] of Object.entries(config)) {
    result[key] = getThemeVar(value);
  }
  
  return result;
}

/**
 * Create color variants
 * 
 * Helper function to create color variants using theme variables.
 * Useful for creating component variants with consistent color usage.
 * 
 * @example
 * ```ts
 * import { createColorVariants } from '@/theme/vanilla-extract/utils';
 * import { styleVariants } from '@vanilla-extract/css';
 * 
 * export const buttonVariants = styleVariants(createColorVariants({
 *   primary: {
 *     background: 'colors.primary.600',
 *     color: 'colors.gray.50',
 *   },
 *   secondary: {
 *     background: 'colors.gray.100',
 *     color: 'colors.gray.900',
 *   },
 * }));
 * ```
 */
export function createColorVariants(
  config: Record<string, Record<string, string>>
): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  
  for (const [variantName, variantConfig] of Object.entries(config)) {
    result[variantName] = {};
    
    for (const [property, themePath] of Object.entries(variantConfig)) {
      result[variantName][property] = getThemeVar(themePath);
    }
  }
  
  return result;
}

/**
 * Theme-aware media queries
 * 
 * While theme variables don't directly support media queries, this utility
 * can help create consistent breakpoints that align with the theme system.
 */
export const breakpoints = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
  '2xl': '(min-width: 1536px)',
} as const;

/**
 * Create media query utilities
 * 
 * Helper to create media query styles using the theme-consistent breakpoints.
 * 
 * @example
 * ```ts
 * import { createMediaQuery } from '@/theme/vanilla-extract/utils';
 * import { style } from '@vanilla-extract/css';
 * 
 * export const responsiveText = style({
 *   fontSize: vars.typography.fontSizes.sm,
 *   '@media': {
 *     [createMediaQuery('md')]: {
 *       fontSize: vars.typography.fontSizes.base,
 *     },
 *   },
 * });
 * ```
 */
export function createMediaQuery(breakpoint: keyof typeof breakpoints): string {
  return breakpoints[breakpoint];
}

/**
 * Type-safe theme variable access
 * 
 * This type provides autocomplete and type checking for theme variable paths.
 * It can be used in TypeScript interfaces and function signatures.
 */
export type ThemeVarPath = 
  | `colors.primary.${keyof ThemeContract['colors']['primary']}`
  | `colors.gray.${keyof ThemeContract['colors']['gray']}`
  | `colors.success.${keyof ThemeContract['colors']['success']}`
  | `colors.warning.${keyof ThemeContract['colors']['warning']}`
  | `colors.error.${keyof ThemeContract['colors']['error']}`
  | `spacing.${keyof ThemeContract['spacing']}`
  | `typography.fontSizes.${keyof ThemeContract['typography']['fontSizes']}`
  | `typography.fontWeights.${keyof ThemeContract['typography']['fontWeights']}`
  | `typography.lineHeights.${keyof ThemeContract['typography']['lineHeights']}`
  | `typography.fontFamilies.${keyof ThemeContract['typography']['fontFamilies']}`;

/**
 * Get theme variable with type safety
 * 
 * Type-safe version of getThemeVar that provides autocomplete and compile-time checking.
 * 
 * @example
 * ```ts
 * const primaryColor = getThemeVarSafe('colors.primary.600'); // ✅ Type-safe
 * const invalidVar = getThemeVarSafe('colors.invalid.600');   // ❌ Type error
 * ```
 */
export function getThemeVarSafe(path: ThemeVarPath): string {
  return getThemeVar(path);
}