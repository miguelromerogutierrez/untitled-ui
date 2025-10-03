import { style } from '@vanilla-extract/css';

/**
 * Base List container styles
 * 
 * The List component is designed to be a minimal container
 * without styles, allowing developers to style it as needed.
 */
export const base = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  outline: 'none',
});