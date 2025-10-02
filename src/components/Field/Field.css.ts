import { style } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const fieldContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing[2],
});

export const label = style({
  color: vars.colors.gray[700],
  fontSize: vars.typography.fontSizes.sm,
  fontWeight: vars.typography.fontWeights.medium,
  fontFamily: vars.typography.fontFamilies.sans,
  lineHeight: vars.typography.lineHeights.normal,
});

export const messageDefault = style({
  color: vars.colors.gray[600],
  fontSize: vars.typography.fontSizes.sm,
  fontWeight: vars.typography.fontWeights.normal,
  fontFamily: vars.typography.fontFamilies.sans,
  lineHeight: vars.typography.lineHeights.normal,
});

export const messageError = style({
  color: vars.colors.error[600],
  fontSize: vars.typography.fontSizes.sm,
  fontWeight: vars.typography.fontWeights.normal,
  fontFamily: vars.typography.fontFamilies.sans,
  lineHeight: vars.typography.lineHeights.normal,
});