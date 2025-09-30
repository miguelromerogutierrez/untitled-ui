/**
 * Vanilla Extract Theme Contract
 * 
 * This file defines the theme contract using createThemeContract from @vanilla-extract/css.
 * The contract establishes the structure and type safety for theme variables that can be
 * used across all *.css.ts files in the project.
 * 
 * The contract mirrors the structure of our runtime theme system to maintain consistency
 * between build-time and runtime theming approaches.
 */

import { createThemeContract } from '@vanilla-extract/css';

/**
 * Color scale contract for semantic color palettes
 * 
 * Each color scale follows a consistent structure from 25 (lightest) to 900 (darkest)
 * following modern design system conventions.
 */
const colorScaleContract = {
  25: '',
  50: '',
  100: '',
  200: '',
  300: '',
  400: '',
  500: '',
  600: '',
  700: '',
  800: '',
  900: '',
};

/**
 * Main Theme Contract
 * 
 * This contract defines all theme variables that will be available as CSS custom properties.
 * The structure matches our TypeScript theme interface to ensure consistency between
 * runtime and build-time theme systems.
 * 
 * Extension Guidelines:
 * - To add new color scales: Add them to the colors object
 * - To add new spacing values: Add them to the spacing object  
 * - To add new typography properties: Add them to the typography object
 * - To add entirely new theme sections: Add them at the root level
 * 
 * Example Extension:
 * ```ts
 * export const themeContract = createThemeContract({
 *   colors: {
 *     // ... existing colors
 *     brand: colorScaleContract,  // New color scale
 *   },
 *   spacing: {
 *     // ... existing spacing
 *   },
 *   // New theme section
 *   shadows: {
 *     sm: '',
 *     md: '',
 *     lg: '',
 *   },
 * });
 * ```
 */
export const themeContract = createThemeContract({
  colors: {
    /**
     * Primary color scale - Main brand colors
     * Used for primary actions, links, and brand elements
     */
    primary: colorScaleContract,
    
    /**
     * Gray color scale - Neutral colors
     * Used for text, borders, backgrounds, and subtle UI elements
     */
    gray: colorScaleContract,
    
    /**
     * Success color scale - Positive states
     * Used for success messages, positive actions, and confirmation states
     */
    success: colorScaleContract,
    
    /**
     * Warning color scale - Cautionary states  
     * Used for warnings, pending states, and attention-grabbing elements
     */
    warning: colorScaleContract,
    
    /**
     * Error color scale - Negative states
     * Used for errors, destructive actions, and critical alerts
     */
    error: colorScaleContract,
    
    /**
     * Secondary color scales - Extended color palette
     * Used for additional brand colors, accent colors, and diverse UI elements
     */
    
    /**
     * Blue Gray color scale - Sophisticated neutral-blue tones
     * Used for professional interfaces and muted backgrounds
     */
    blueGray: colorScaleContract,
    
    /**
     * Blue Light color scale - Bright, airy blue tones
     * Used for information, sky-like elements, and modern interfaces
     */
    blueLight: colorScaleContract,
    
    /**
     * Blue color scale - Standard blue tones
     * Used for links, information states, and professional elements
     */
    blue: colorScaleContract,
    
    /**
     * Indigo color scale - Deep purple-blue tones
     * Used for premium features, depth, and sophisticated accents
     */
    indigo: colorScaleContract,
    
    /**
     * Purple color scale - Rich purple tones
     * Used for creativity, luxury, and distinctive branding
     */
    purple: colorScaleContract,
    
    /**
     * Pink color scale - Vibrant pink tones
     * Used for playful elements, highlights, and feminine touches
     */
    pink: colorScaleContract,
    
    /**
     * Rose color scale - Warm pink-red tones
     * Used for romantic themes, warmth, and gentle emphasis
     */
    rose: colorScaleContract,
    
    /**
     * Orange color scale - Energetic orange tones
     * Used for calls-to-action, energy, and warm accents
     */
    orange: colorScaleContract,
  },
  
  spacing: {
    /**
     * Spacing scale - Consistent spacing values
     * Used for margins, padding, gaps, and layout spacing
     * 
     * Scale: 0px, 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px, 128px, 160px, 192px, 224px, 256px
     */
    0: '',
    1: '',   // 4px
    2: '',   // 8px  
    3: '',   // 12px
    4: '',   // 16px
    5: '',   // 20px
    6: '',   // 24px
    8: '',   // 32px
    10: '',  // 40px
    12: '',  // 48px
    16: '',  // 64px
    20: '',  // 80px
    24: '',  // 96px
    32: '',  // 128px
    40: '',  // 160px
    48: '',  // 192px
    56: '',  // 224px
    64: '',  // 256px
    
    // Extension point: Add new spacing values here
    // Example:
    // 72: '',  // 288px
    // 80: '',  // 320px
  },
  
  typography: {
    /**
     * Font size scale - Consistent typography sizes
     * Used for text elements, headings, and UI components
     */
    fontSizes: {
      xs: '',     // 12px
      sm: '',     // 14px  
      base: '',   // 16px
      lg: '',     // 18px
      xl: '',     // 20px
      '2xl': '',  // 24px
      '3xl': '',  // 30px
      '4xl': '',  // 36px
      '5xl': '',  // 48px
      '6xl': '',  // 60px
      '7xl': '',  // 72px
      '8xl': '',  // 96px
      '9xl': '',  // 128px
    },
    
    /**
     * Font weight scale - Typography weights
     * Used for text emphasis and hierarchy
     */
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
    
    /**
     * Line height scale - Typography leading
     * Used for text readability and vertical rhythm
     */
    lineHeights: {
      none: '',     // 1
      tight: '',    // 1.25
      snug: '',     // 1.375
      normal: '',   // 1.5
      relaxed: '',  // 1.625
      loose: '',    // 2
    },
    
    /**
     * Font family stacks - Typography families
     * Used for different text contexts and design needs
     */
    fontFamilies: {
      sans: '',  // Inter, system-ui, sans-serif
      mono: '',  // Fira Code, Monaco, Consolas, monospace  
    },
    
    // Extension point: Add new typography properties here
    // Example:
    // letterSpacing: {
    //   tight: '',
    //   normal: '',
    //   wide: '',
    // },
  },
  
  // Extension point: Add new theme sections here
  // Example:
  // shadows: {
  //   sm: '',
  //   md: '',
  //   lg: '',
  //   xl: '',
  // },
  // borderRadius: {
  //   none: '',
  //   sm: '',
  //   md: '',
  //   lg: '',
  //   full: '',
  // },
  // zIndex: {
  //   dropdown: '',
  //   sticky: '',
  //   fixed: '',
  //   modal: '',
  //   popover: '',
  //   tooltip: '',
  // },
});

/**
 * Theme Contract Type
 * 
 * This type represents the structure of the theme contract and can be used
 * for type safety when creating new themes or accessing theme variables.
 */
export type ThemeContract = typeof themeContract;