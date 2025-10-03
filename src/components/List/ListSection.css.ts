import { style, globalStyle } from '@vanilla-extract/css';
import { vars } from '@/theme/default/utils';

export const base = style({
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

// Global style to add border to the last ListItem in sections with border
globalStyle('.list-section-with-border > li:last-child button', {
  borderBottom: `1px solid ${vars.colors.gray[200]}`,
});