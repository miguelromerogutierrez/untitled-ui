import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/theme/default';

export const base = style({
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: '16px',
  lineHeight: '24px',
  width: '100%',
  borderRadius: '6px',
  border: `1px solid ${vars.colors.gray[300]}`,
  backgroundColor: '#FFFFFF',
  color: vars.colors.gray[900],
  padding: `${vars.spacing[2]} ${vars.spacing[3]}`,
  transition: 'border-color 0.1s ease-in-out, box-shadow 0.1s ease-in-out',
  outline: 'none',
  boxShadow: vars.shadows.xs,
  
  selectors: {
    '&::placeholder': {
      color: vars.colors.gray[500],
    },
    
    '&:focus': {
      borderColor: vars.colors.primary[600],
      boxShadow: vars.shadows.focus,
    },
    
    '&:disabled': {
      backgroundColor: vars.colors.gray[50],
      borderColor: vars.colors.gray[200],
      color: vars.colors.gray[400],
      cursor: 'not-allowed',
    },
    
    '&:disabled::placeholder': {
      color: vars.colors.gray[400],
    },
  },
});

export const variants = styleVariants({
  default: {},
  error: {
    borderColor: vars.colors.error[300],
    
    selectors: {
      '&:focus': {
        borderColor: vars.colors.error[600],
        boxShadow: vars.shadows.error,
      },
    },
  },
  ghost: {
    'selectors': {
      '&&': {
        padding: 0,
        border: 'none',
        backgroundColor: 'transparent',
        borderRadius: 0,
        boxShadow: 'none',
      },
      '&&:focus': {
        border: 'none',
        boxShadow: 'none',
      },
      '&&:disabled': {
        backgroundColor: 'transparent',
        border: 'none',
      },
    }
  },
});

