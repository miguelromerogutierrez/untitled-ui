import { style } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const base = style({
  display: 'block',
  width: '100%',
  padding: `${vars.spacing[3]} ${vars.spacing[4]}`,
  color: vars.colors.gray[700],
  backgroundColor: vars.colors.gray[25],
  border: 'none',
  textAlign: 'left',
  cursor: 'pointer',
  outline: 'none',
  transition: 'all 0.2s ease-in-out',

  ':hover': {
    backgroundColor: vars.colors.gray[50],
  },

  ':focus': {
    backgroundColor: vars.colors.gray[50],
  },

  ':focus-visible': {
    outline: '2px solid',
    outlineColor: vars.colors.primary[500],
    outlineOffset: '-2px',
  },

  ':disabled': {
    color: vars.colors.gray[200],
    cursor: 'not-allowed',
  },

  selectors: {
    '&[aria-selected="true"]': {
      backgroundColor: vars.colors.gray[50],
    },
  },
});