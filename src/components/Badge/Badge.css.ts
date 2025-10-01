import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  fontFamily: vars.typography.fontFamilies.sans,
  fontWeight: vars.typography.fontWeights.medium,
  cursor: 'default',
  outline: 'none',
  border: 'none',
  textDecoration: 'none',
  gap: vars.spacing[1],
  
  ':focus-visible': {
    outline: '2px solid',
    outlineColor: vars.colors.primary[500],
    outlineOffset: '2px',
  },
});

export const clickable = style({
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  
  ':hover': {
    transform: 'translateY(-1px)',
  },
  
  ':active': {
    transform: 'translateY(0)',
  },
});

export const icon = style({
  width: '16px',
  height: '16px',
  flexShrink: 0,
});

export const sizeVariants = styleVariants({
  sm: {
    padding: `2px ${vars.spacing[2]}`,
    fontSize: vars.typography.fontSizes.xs,
    lineHeight: vars.typography.lineHeights.tight,
  },
  md: {
    padding: `2px ${vars.spacing[3]}`,
    fontSize: vars.typography.fontSizes.sm,
    lineHeight: vars.typography.lineHeights.tight,
  },
  lg: {
    padding: `${vars.spacing[1]} ${vars.spacing[4]}`,
    fontSize: vars.typography.fontSizes.base,
    lineHeight: vars.typography.lineHeights.normal,
  },
});

export const colorVariants = styleVariants({
  primary: {
    backgroundColor: vars.colors.primary[50],
    color: vars.colors.primary[700],
  },
  gray: {
    backgroundColor: vars.colors.gray[50],
    color: vars.colors.gray[700],
  },
  success: {
    backgroundColor: vars.colors.success[50],
    color: vars.colors.success[700],
  },
  warning: {
    backgroundColor: vars.colors.warning[50],
    color: vars.colors.warning[700],
  },
  error: {
    backgroundColor: vars.colors.error[50],
    color: vars.colors.error[700],
  },
  blueGray: {
    backgroundColor: vars.colors.blueGray[50],
    color: vars.colors.blueGray[700],
  },
  blueLight: {
    backgroundColor: vars.colors.blueLight[50],
    color: vars.colors.blueLight[700],
  },
  blue: {
    backgroundColor: vars.colors.blue[50],
    color: vars.colors.blue[700],
  },
  indigo: {
    backgroundColor: vars.colors.indigo[50],
    color: vars.colors.indigo[700],
  },
  purple: {
    backgroundColor: vars.colors.purple[50],
    color: vars.colors.purple[700],
  },
  pink: {
    backgroundColor: vars.colors.pink[50],
    color: vars.colors.pink[700],
  },
  rose: {
    backgroundColor: vars.colors.rose[50],
    color: vars.colors.rose[700],
  },
  orange: {
    backgroundColor: vars.colors.orange[50],
    color: vars.colors.orange[700],
  },
});