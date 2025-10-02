import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const container = style({
  display: 'inline-flex',
  alignItems: 'center',
  position: 'relative',
  width: '100%',
  borderRadius: '6px',
  border: `1px solid ${vars.colors.gray[300]}`,
  backgroundColor: '#FFFFFF',
  padding: `${vars.spacing[3]} ${vars.spacing[4]}`,
  transition: 'border-color 0.1s ease-in-out, box-shadow 0.1s ease-in-out',
  
  selectors: {
    '&:focus-within': {
      borderColor: vars.colors.primary[300],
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

export const selectWrapper = style({
  flex: 1,
  minWidth: 0,
  appearance: 'none',
  background: 'none',
  border: 'none',
  outline: 'none',
  color: vars.colors.gray[900],
  fontSize: '16px',
  lineHeight: '24px',
  cursor: 'pointer',
  paddingRight: vars.spacing[6],
  
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      color: vars.colors.gray[400],
    },
    '&:invalid': {
      color: vars.colors.gray[500],
    },
  },
});

export const iconWrapper = style({
  position: 'absolute',
  right: vars.spacing[4],
  top: '50%',
  transform: 'translateY(-50%)',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const icon = style({
  color: vars.colors.gray[500],
  transition: 'transform 0.1s ease-in-out',

  selectors: {
    [`${selectWrapper}:focus ~ div > &`]: {
      transform: 'rotate(180deg)',
    },
  }
});

export const iconDisabled = style({
  color: vars.colors.gray[400],
});
