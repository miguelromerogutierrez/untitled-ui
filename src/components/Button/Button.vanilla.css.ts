/**
 * Vanilla Extract Theme Example - Button Styles
 * 
 * This file demonstrates how to use the Vanilla Extract theme system
 * to create component styles with theme variables.
 */

import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

/**
 * Base button styles using theme variables
 * 
 * This demonstrates how to access theme variables in *.css.ts files
 * using the vars object or getThemeVar function.
 */
export const vanillaBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: vars.typography.fontFamilies.sans,
  fontWeight: vars.typography.fontWeights.medium,
  textDecoration: 'none',
  cursor: 'pointer',
  border: 'none',
  borderRadius: '6px',
  transition: 'all 0.2s ease-in-out',
  outline: 'none',
  
  ':focus-visible': {
    outline: '2px solid',
    outlineColor: vars.colors.primary[500],
    outlineOffset: '2px',
  },
  
  ':disabled': {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
});

/**
 * Button variant styles using theme variables
 * 
 * This demonstrates how to create style variants that use theme colors
 * for consistent design across different button types.
 */
export const vanillaVariants = styleVariants({
  primary: {
    backgroundColor: vars.colors.primary[600],
    color: vars.colors.gray[50],
    
    ':hover': {
      backgroundColor: vars.colors.primary[700],
    },
    
    ':active': {
      backgroundColor: vars.colors.primary[800],
    },
  },
  secondary: {
    backgroundColor: vars.colors.gray[100],
    color: vars.colors.gray[900],
    
    ':hover': {
      backgroundColor: vars.colors.gray[200],
    },
    
    ':active': {
      backgroundColor: vars.colors.gray[300],
    },
  },
  outline: {
    backgroundColor: 'transparent',
    color: vars.colors.primary[600],
    border: `1px solid ${vars.colors.primary[600]}`,
    
    ':hover': {
      backgroundColor: vars.colors.primary[50],
    },
    
    ':active': {
      backgroundColor: vars.colors.primary[100],
    },
  },
  success: {
    backgroundColor: vars.colors.success[600],
    color: vars.colors.gray[50],
    
    ':hover': {
      backgroundColor: vars.colors.success[700],
    },
    
    ':active': {
      backgroundColor: vars.colors.success[800],
    },
  },
  warning: {
    backgroundColor: vars.colors.warning[600],
    color: vars.colors.gray[50],
    
    ':hover': {
      backgroundColor: vars.colors.warning[700],
    },
    
    ':active': {
      backgroundColor: vars.colors.warning[800],
    },
  },
  error: {
    backgroundColor: vars.colors.error[600],
    color: vars.colors.gray[50],
    
    ':hover': {
      backgroundColor: vars.colors.error[700],
    },
    
    ':active': {
      backgroundColor: vars.colors.error[800],
    },
  },
});

/**
 * Button size styles using theme spacing
 * 
 * This demonstrates how to use theme spacing variables for consistent
 * sizing across components.
 */
export const vanillaSizes = styleVariants({
  sm: {
    padding: `${vars.spacing[2]} ${vars.spacing[3]}`,
    fontSize: vars.typography.fontSizes.sm,
  },
  md: {
    padding: `${vars.spacing[3]} ${vars.spacing[4]}`,
    fontSize: vars.typography.fontSizes.base,
  },
  lg: {
    padding: `${vars.spacing[4]} ${vars.spacing[6]}`,
    fontSize: vars.typography.fontSizes.lg,
  },
});

/**
 * Advanced example: Responsive button styles
 * 
 * This demonstrates how to create responsive styles using theme variables
 * and media queries.
 */
export const responsiveButton = style({
  padding: `${vars.spacing[2]} ${vars.spacing[3]}`,
  fontSize: vars.typography.fontSizes.sm,
  
  '@media': {
    '(min-width: 768px)': {
      padding: `${vars.spacing[3]} ${vars.spacing[4]}`,
      fontSize: vars.typography.fontSizes.base,
    },
    '(min-width: 1024px)': {
      padding: `${vars.spacing[4]} ${vars.spacing[6]}`,
      fontSize: vars.typography.fontSizes.lg,
    },
  },
});

/**
 * Theme-aware component states
 * 
 * This demonstrates how to create component states that adapt to theme changes.
 * When a different theme is applied, these styles automatically update.
 */
export const statefulButton = style({
  backgroundColor: vars.colors.primary[600],
  color: vars.colors.gray[50],
  border: `1px solid ${vars.colors.primary[600]}`,
  
  // Loading state
  selectors: {
    '&[data-loading="true"]': {
      backgroundColor: vars.colors.gray[400],
      borderColor: vars.colors.gray[400],
      cursor: 'not-allowed',
    },
    
    // Success state
    '&[data-success="true"]': {
      backgroundColor: vars.colors.success[600],
      borderColor: vars.colors.success[600],
    },
    
    // Error state  
    '&[data-error="true"]': {
      backgroundColor: vars.colors.error[600],
      borderColor: vars.colors.error[600],
    },
  },
});