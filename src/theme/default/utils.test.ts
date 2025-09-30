import { describe, it, expect } from 'vitest';
import { getThemeVar, vars, createColorVariants, createResponsiveSpacing, getThemeVarSafe } from './utils';
import { themeContract } from './contract.css';

describe('Vanilla Extract Theme Utils', () => {
  describe('getThemeVar', () => {
    it('retrieves valid theme variables', () => {
      expect(getThemeVar('colors.primary.600')).toBe(themeContract.colors.primary[600]);
      expect(getThemeVar('spacing.4')).toBe(themeContract.spacing[4]);
      expect(getThemeVar('typography.fontSizes.base')).toBe(themeContract.typography.fontSizes.base);
    });

    it('throws error for invalid paths', () => {
      expect(() => getThemeVar('colors.invalid.600')).toThrow('Theme variable not found at path: colors.invalid.600');
      expect(() => getThemeVar('nonexistent.path')).toThrow('Theme variable not found at path: nonexistent.path');
    });

    it('throws error for non-string values', () => {
      expect(() => getThemeVar('colors.primary')).toThrow('Theme variable at path "colors.primary" is not a valid CSS custom property');
    });
  });

  describe('vars object', () => {
    it('provides access to color variables', () => {
      expect(vars.colors.primary[600]).toBe(themeContract.colors.primary[600]);
      expect(vars.colors.gray[500]).toBe(themeContract.colors.gray[500]);
      expect(vars.colors.success[600]).toBe(themeContract.colors.success[600]);
      
      // Check secondary colors access
      expect(vars.colors.blue[500]).toBe(themeContract.colors.blue[500]);
      expect(vars.colors.indigo[600]).toBe(themeContract.colors.indigo[600]);
      expect(vars.colors.purple[400]).toBe(themeContract.colors.purple[400]);
      expect(vars.colors.pink[300]).toBe(themeContract.colors.pink[300]);
      expect(vars.colors.orange[500]).toBe(themeContract.colors.orange[500]);
      
      // Check 25 shade access
      expect(vars.colors.primary[25]).toBe(themeContract.colors.primary[25]);
      expect(vars.colors.blue[25]).toBe(themeContract.colors.blue[25]);
    });

    it('provides access to spacing variables', () => {
      expect(vars.spacing[4]).toBe(themeContract.spacing[4]);
      expect(vars.spacing[8]).toBe(themeContract.spacing[8]);
      expect(vars.spacing[16]).toBe(themeContract.spacing[16]);
    });

    it('provides access to typography variables', () => {
      expect(vars.typography.fontSizes.base).toBe(themeContract.typography.fontSizes.base);
      expect(vars.typography.fontWeights.medium).toBe(themeContract.typography.fontWeights.medium);
      expect(vars.typography.lineHeights.normal).toBe(themeContract.typography.lineHeights.normal);
    });
  });

  describe('createColorVariants', () => {
    it('creates color variants using theme variables', () => {
      const colorVariants = createColorVariants({
        primary: {
          background: 'colors.primary.600',
          color: 'colors.gray.50',
        },
        secondary: {
          background: 'colors.gray.100',
          color: 'colors.gray.900',
        },
      });

      expect(colorVariants).toEqual({
        primary: {
          background: themeContract.colors.primary[600],
          color: themeContract.colors.gray[50],
        },
        secondary: {
          background: themeContract.colors.gray[100],
          color: themeContract.colors.gray[900],
        },
      });
    });

    it('handles multiple CSS properties', () => {
      const variants = createColorVariants({
        outlined: {
          backgroundColor: 'colors.primary.50',
          borderColor: 'colors.primary.600',
          color: 'colors.primary.600',
        },
      });

      expect(variants.outlined).toEqual({
        backgroundColor: themeContract.colors.primary[50],
        borderColor: themeContract.colors.primary[600],
        color: themeContract.colors.primary[600],
      });
    });
  });

  describe('createResponsiveSpacing', () => {
    it('creates responsive spacing configuration', () => {
      const responsiveSpacing = createResponsiveSpacing({
        sm: 'spacing.2',
        md: 'spacing.4',
        lg: 'spacing.6',
      });

      expect(responsiveSpacing).toEqual({
        sm: themeContract.spacing[2],
        md: themeContract.spacing[4],
        lg: themeContract.spacing[6],
      });
    });

    it('works with typography variables', () => {
      const responsiveTypography = createResponsiveSpacing({
        small: 'typography.fontSizes.sm',
        large: 'typography.fontSizes.lg',
      });

      expect(responsiveTypography).toEqual({
        small: themeContract.typography.fontSizes.sm,
        large: themeContract.typography.fontSizes.lg,
      });
    });
  });

  describe('getThemeVarSafe', () => {
    it('provides type-safe access to theme variables', () => {
      // These should compile without TypeScript errors
      expect(getThemeVarSafe('colors.primary.600')).toBe(themeContract.colors.primary[600]);
      expect(getThemeVarSafe('spacing.4')).toBe(themeContract.spacing[4]);
      expect(getThemeVarSafe('typography.fontSizes.base')).toBe(themeContract.typography.fontSizes.base);
    });

    it('returns the same values as getThemeVar', () => {
      const path = 'colors.primary.600';
      expect(getThemeVarSafe(path as any)).toBe(getThemeVar(path));
    });
  });

  describe('theme contract structure', () => {
    it('has the correct color structure', () => {
      expect(themeContract.colors).toHaveProperty('primary');
      expect(themeContract.colors).toHaveProperty('gray');
      expect(themeContract.colors).toHaveProperty('success');
      expect(themeContract.colors).toHaveProperty('warning');
      expect(themeContract.colors).toHaveProperty('error');
      
      // Check secondary colors
      expect(themeContract.colors).toHaveProperty('blueGray');
      expect(themeContract.colors).toHaveProperty('blueLight');
      expect(themeContract.colors).toHaveProperty('blue');
      expect(themeContract.colors).toHaveProperty('indigo');
      expect(themeContract.colors).toHaveProperty('purple');
      expect(themeContract.colors).toHaveProperty('pink');
      expect(themeContract.colors).toHaveProperty('rose');
      expect(themeContract.colors).toHaveProperty('orange');
      
      // Check color scale structure (including 25 shade)
      const colorScales = [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
      for (const scale of colorScales) {
        expect(themeContract.colors.primary).toHaveProperty(scale.toString());
        expect(themeContract.colors.blue).toHaveProperty(scale.toString());
        expect(themeContract.colors.indigo).toHaveProperty(scale.toString());
      }
    });

    it('has the correct spacing structure', () => {
      const spacingKeys = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64];
      for (const key of spacingKeys) {
        expect(themeContract.spacing).toHaveProperty(key.toString());
      }
    });

    it('has the correct typography structure', () => {
      expect(themeContract.typography).toHaveProperty('fontSizes');
      expect(themeContract.typography).toHaveProperty('fontWeights');
      expect(themeContract.typography).toHaveProperty('lineHeights');
      expect(themeContract.typography).toHaveProperty('fontFamilies');
      
      // Check font size keys
      const fontSizeKeys = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'];
      for (const key of fontSizeKeys) {
        expect(themeContract.typography.fontSizes).toHaveProperty(key);
      }
    });
  });
});