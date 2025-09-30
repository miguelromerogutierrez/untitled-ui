import { style, styleVariants } from '@vanilla-extract/css';
import { colors, spacing, fontSizes, fontWeights } from '@/theme/tokens';

export const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'inherit',
  fontWeight: fontWeights.medium,
  textDecoration: 'none',
  cursor: 'pointer',
  border: 'none',
  borderRadius: '6px',
  transition: 'all 0.2s ease-in-out',
  outline: 'none',
  
  ':focus-visible': {
    outline: '2px solid',
    outlineColor: colors.primary[500],
    outlineOffset: '2px',
  },
  
  ':disabled': {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
});

export const variants = styleVariants({
  primary: {
    backgroundColor: colors.primary[600],
    color: 'white',
    
    ':hover': {
      backgroundColor: colors.primary[700],
    },
    
    ':active': {
      backgroundColor: colors.primary[800],
    },
  },
  secondary: {
    backgroundColor: colors.gray[100],
    color: colors.gray[900],
    
    ':hover': {
      backgroundColor: colors.gray[200],
    },
    
    ':active': {
      backgroundColor: colors.gray[300],
    },
  },
  outline: {
    backgroundColor: 'transparent',
    color: colors.primary[600],
    border: `1px solid ${colors.primary[600]}`,
    
    ':hover': {
      backgroundColor: colors.primary[50],
    },
    
    ':active': {
      backgroundColor: colors.primary[100],
    },
  },
});

export const sizes = styleVariants({
  sm: {
    padding: `${spacing[2]} ${spacing[3]}`,
    fontSize: fontSizes.sm,
  },
  md: {
    padding: `${spacing[3]} ${spacing[4]}`,
    fontSize: fontSizes.base,
  },
  lg: {
    padding: `${spacing[4]} ${spacing[6]}`,
    fontSize: fontSizes.lg,
  },
});