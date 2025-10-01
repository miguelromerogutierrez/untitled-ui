import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils'

export const container = style({
  display: 'inline-flex',
  alignItems: 'center',
  position: 'relative',
  width: '100%',
  borderRadius: '6px',
  border: `1px solid ${vars.colors.gray[300]}`,
  backgroundColor: '#FFFFFF',
  padding: `${vars.spacing[2]} ${vars.spacing[3]}`,
  gap: vars.spacing[1],
  transition: 'border-color 0.1s ease-in-out, box-shadow 0.1s ease-in-out',
  boxShadow: vars.shadows.xs,
  
  selectors: {
    '&:focus-within': {
      borderColor: vars.colors.primary[600],
      boxShadow: vars.shadows.focus,
    },
  },
});

export const variants = styleVariants({
  default: {},
  error: {
    borderColor: vars.colors.error[600],
    
    selectors: {
      '&:focus-within': {
        borderColor: vars.colors.error[600],
        boxShadow: vars.shadows.error,
      },
    },
  },
  disabled: {
    backgroundColor: vars.colors.gray[50],
    borderColor: vars.colors.gray[200],
    cursor: 'not-allowed',
    
    selectors: {
      '&:focus-within': {
        borderColor: vars.colors.gray[200],
        boxShadow: 'none',
      },
    },
  },
});

export const inputWrapper = style({
  flex: 1,
  minWidth: 0,
});

export const prefixSuffix = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: '100%',
  color: vars.colors.gray[500],
  fontSize: '16px',
  lineHeight: '24px',
});
