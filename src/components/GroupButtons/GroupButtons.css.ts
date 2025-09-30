import { style } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const container = style({
  display: 'inline-flex',
  borderRadius: '8px',
  border: `1px solid ${vars.colors.gray[300]}`,
  backgroundColor: 'white',
  boxShadow: vars.shadows.xs,
  overflow: 'hidden',
});

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.spacing[2],
  padding: `${vars.spacing[2]} ${vars.spacing[4]}`,
  backgroundColor: 'white',
  color: vars.colors.gray[700],
  fontSize: vars.typography.fontSizes.sm,
  fontWeight: vars.typography.fontWeights.medium,
  fontFamily: vars.typography.fontFamilies.sans,
  border: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  
  ':hover': {
    backgroundColor: vars.colors.gray[50],
  },
  
  ':focus-visible': {
    outline: '2px solid',
    outlineColor: vars.colors.primary[500],
    outlineOffset: '-2px',
    zIndex: 1,
  },
  
  ':disabled': {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  
  selectors: {
    '&:not(:last-child)': {
      borderRight: `1px solid ${vars.colors.gray[300]}`,
    },
  },
});