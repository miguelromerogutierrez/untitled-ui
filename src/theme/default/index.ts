/**
 * Vanilla Extract Theme Module
 * 
 * This module provides a complete Vanilla Extract theming solution using
 * createThemeContract and createTheme from @vanilla-extract/css.
 * 
 * Key Features:
 * - Type-safe theme contracts
 * - CSS custom properties generation
 * - Theme variable utilities
 * - Build-time theme optimization
 * - Future extensibility support
 */

// Theme contract and types
export { themeContract, type ThemeContract } from './contract.css';

// Theme implementations
export { 
  defaultTheme, 
  themes, 
  defaultThemeClass,
  type ThemeName 
} from './themes.css';

// Theme utilities and helpers
export {
  getThemeVar,
  getThemeVarSafe,
  vars,
  createColorVariants,
  createResponsiveSpacing,
  createMediaQuery,
  breakpoints,
  type ThemeVarPath,
} from './utils';

/**
 * Quick Start Guide
 * 
 * 1. Apply theme to your app:
 * ```tsx
 * import { defaultTheme } from '@/theme/vanilla-extract';
 * 
 * function App() {
 *   return (
 *     <div className={defaultTheme}>
 *       <YourComponents />
 *     </div>
 *   );
 * }
 * ```
 * 
 * 2. Use theme variables in *.css.ts files:
 * ```ts
 * import { vars } from '@/theme/vanilla-extract';
 * import { style } from '@vanilla-extract/css';
 * 
 * export const myStyle = style({
 *   backgroundColor: vars.colors.primary[600],
 *   padding: vars.spacing[4],
 *   fontSize: vars.typography.fontSizes.base,
 * });
 * ```
 * 
 * 3. Create theme-aware components:
 * ```tsx
 * import { myStyle } from './MyComponent.css';
 * 
 * export function MyComponent() {
 *   return <div className={myStyle}>Themed content</div>;
 * }
 * ```
 */