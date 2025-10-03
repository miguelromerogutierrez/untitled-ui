import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../../theme/default/utils';

export const checkboxButtonContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing[2],
  cursor: 'pointer',
  
  selectors: {
    '&[data-disabled="true"]': {
      cursor: 'not-allowed',
    },
  },
});

export const checkboxButtonBase = style({
  width: vars.spacing[4],
  height: vars.spacing[4],
  borderRadius: '4px',
  border: `1px solid ${vars.colors.gray[300]}`,
  backgroundColor: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s ease',
  position: 'relative',
  flexShrink: 0,
  
  selectors: {
    '&:focus': {
      outline: 'none',
      boxShadow: vars.shadows.focus,
    },
    
    '&:focus-visible': {
      outline: 'none',
      boxShadow: vars.shadows.focus,
    },
  },
});

export const checkboxButtonVariants = styleVariants({
  default: {
    backgroundColor: 'white',
    borderColor: vars.colors.gray[300],
  },
  
  checked: {
    backgroundColor: vars.colors.primary[50],
    borderColor: vars.colors.primary[600],
  },
  
  indeterminate: {
    backgroundColor: vars.colors.primary[50],
    borderColor: vars.colors.primary[600],
  },
  
  disabled: {
    backgroundColor: vars.colors.gray[100],
    borderColor: vars.colors.gray[200],
    cursor: 'not-allowed',
  },
  
  error: {
    borderColor: vars.colors.error[300],
  },
});

export const checkboxButtonIcon = style({
  opacity: 0,
  transition: 'opacity 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  
  selectors: {
    '[data-checked="true"] &': {
      opacity: 1,
    },
    '[data-indeterminate="true"] &': {
      opacity: 1,
    },
  },
});

export const checkboxButtonText = style({
  fontSize: vars.typography.fontSizes.sm,
  fontWeight: vars.typography.fontWeights.medium,
  color: vars.colors.gray[700],
  userSelect: 'none',
  
  selectors: {
    '[data-disabled="true"] &': {
      color: vars.colors.gray[400],
    },
  },
});

export const indeterminateIcon = style({
  width: '8px',
  height: '2px',
  backgroundColor: vars.colors.primary[600],
  borderRadius: '1px',
});