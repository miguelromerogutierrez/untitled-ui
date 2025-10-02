import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Field } from './Field';
import { Input } from '../Input';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('Field', () => {
  describe('Field component', () => {
    it('renders children correctly', () => {
      renderWithTheme(
        <Field>
          <div>Test content</div>
        </Field>
      );
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('accepts and forwards additional props', () => {
      renderWithTheme(
        <Field data-testid="field-wrapper" aria-label="test field">
          <div>Content</div>
        </Field>
      );
      const field = screen.getByTestId('field-wrapper');
      expect(field).toHaveAttribute('aria-label', 'test field');
    });

    it('merges custom className', () => {
      renderWithTheme(
        <Field className="custom-field" data-testid="field-wrapper">
          <div>Content</div>
        </Field>
      );
      const field = screen.getByTestId('field-wrapper');
      expect(field).toHaveClass('custom-field');
    });

    it('has correct display name', () => {
      expect(Field.displayName).toBe('Field');
    });

    it('defaults to default state', () => {
      renderWithTheme(
        <Field>
          <Field.Message>Default message</Field.Message>
        </Field>
      );
      const message = screen.getByText('Default message');
      expect(message.className).toContain('messageDefault');
    });

    it('supports error state', () => {
      renderWithTheme(
        <Field state="error">
          <Field.Message>Error message</Field.Message>
        </Field>
      );
      const message = screen.getByText('Error message');
      expect(message.className).toContain('messageError');
    });
  });

  describe('Field.Label component', () => {
    it('renders label text correctly', () => {
      renderWithTheme(
        <Field>
          <Field.Label>Email Address</Field.Label>
        </Field>
      );
      expect(screen.getByText('Email Address')).toBeInTheDocument();
    });

    it('supports htmlFor attribute for accessibility', () => {
      renderWithTheme(
        <Field>
          <Field.Label htmlFor="email-input">Email Address</Field.Label>
        </Field>
      );
      const label = screen.getByText('Email Address');
      expect(label).toHaveAttribute('for', 'email-input');
    });

    it('accepts additional label attributes', () => {
      renderWithTheme(
        <Field>
          <Field.Label data-testid="field-label" title="Email field">
            Email Address
          </Field.Label>
        </Field>
      );
      const label = screen.getByTestId('field-label');
      expect(label).toHaveAttribute('title', 'Email field');
    });

    it('merges custom className', () => {
      renderWithTheme(
        <Field>
          <Field.Label className="custom-label" data-testid="field-label">
            Email Address
          </Field.Label>
        </Field>
      );
      const label = screen.getByTestId('field-label');
      expect(label).toHaveClass('custom-label');
    });

    it('has correct display name', () => {
      expect(Field.Label.displayName).toBe('Field.Label');
    });

    it('applies label styles', () => {
      renderWithTheme(
        <Field>
          <Field.Label data-testid="field-label">Email Address</Field.Label>
        </Field>
      );
      const label = screen.getByTestId('field-label');
      expect(label.className).toContain('label');
    });
  });

  describe('Field.Message component', () => {
    it('renders message content correctly', () => {
      renderWithTheme(
        <Field>
          <Field.Message>Please enter a valid email</Field.Message>
        </Field>
      );
      expect(screen.getByText('Please enter a valid email')).toBeInTheDocument();
    });

    it('supports React.ReactNode children', () => {
      renderWithTheme(
        <Field>
          <Field.Message>
            <span>Error: </span>
            <strong>Invalid email format</strong>
          </Field.Message>
        </Field>
      );
      expect(screen.getByText('Error:')).toBeInTheDocument();
      expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    });

    it('accepts additional div attributes', () => {
      renderWithTheme(
        <Field>
          <Field.Message data-testid="field-message" role="alert">
            Error message
          </Field.Message>
        </Field>
      );
      const message = screen.getByTestId('field-message');
      expect(message).toHaveAttribute('role', 'alert');
    });

    it('merges custom className', () => {
      renderWithTheme(
        <Field>
          <Field.Message className="custom-message" data-testid="field-message">
            Message
          </Field.Message>
        </Field>
      );
      const message = screen.getByTestId('field-message');
      expect(message).toHaveClass('custom-message');
    });

    it('has correct display name', () => {
      expect(Field.Message.displayName).toBe('Field.Message');
    });

    it('applies default message styles when field state is default', () => {
      renderWithTheme(
        <Field state="default">
          <Field.Message data-testid="field-message">Default message</Field.Message>
        </Field>
      );
      const message = screen.getByTestId('field-message');
      expect(message.className).toContain('messageDefault');
    });

    it('applies error message styles when field state is error', () => {
      renderWithTheme(
        <Field state="error">
          <Field.Message data-testid="field-message">Error message</Field.Message>
        </Field>
      );
      const message = screen.getByTestId('field-message');
      expect(message.className).toContain('messageError');
    });

    it('throws error when used outside Field context', () => {
      // Suppress console.error for this test
      const originalError = console.error;
      console.error = () => {};

      expect(() => {
        render(
          <div className={defaultTheme}>
            <Field.Message>Message outside field</Field.Message>
          </div>
        );
      }).toThrow('Field sub-components must be used within a Field component');

      console.error = originalError;
    });
  });

  describe('Integration with Input component', () => {
    it('renders Input component inside Field', () => {
      renderWithTheme(
        <Field>
          <Field.Label htmlFor="email">Email Address</Field.Label>
          <Input id="email" type="email" placeholder="Enter your email" />
          <Field.Message>Please enter a valid email</Field.Message>
        </Field>
      );

      expect(screen.getByText('Email Address')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
      expect(screen.getByText('Please enter a valid email')).toBeInTheDocument();
    });

    it('maintains Input functionality within Field', () => {
      renderWithTheme(
        <Field>
          <Field.Label htmlFor="password">Password</Field.Label>
          <Input id="password" type="password" disabled />
          <Field.Message>Password is required</Field.Message>
        </Field>
      );

      const input = screen.getByLabelText('Password');
      expect(input).toBeDisabled();
      expect(input).toHaveAttribute('type', 'password');
    });

    it('works with Input error state when Field is in error state', () => {
      renderWithTheme(
        <Field state="error">
          <Field.Label htmlFor="email">Email Address</Field.Label>
          <Input id="email" type="email" error />
          <Field.Message>Invalid email address</Field.Message>
        </Field>
      );

      expect(screen.getByText('Invalid email address')).toBeInTheDocument();
      const message = screen.getByText('Invalid email address');
      expect(message.className).toContain('messageError');
    });
  });

  describe('Accessibility', () => {
    it('properly associates label with input', () => {
      renderWithTheme(
        <Field>
          <Field.Label htmlFor="email-input">Email Address</Field.Label>
          <Input id="email-input" type="email" />
        </Field>
      );

      const input = screen.getByLabelText('Email Address');
      expect(input).toHaveAttribute('id', 'email-input');
    });

    it('supports ARIA attributes on message', () => {
      renderWithTheme(
        <Field state="error">
          <Field.Label htmlFor="password">Password</Field.Label>
          <Input id="password" type="password" aria-describedby="password-error" />
          <Field.Message id="password-error" role="alert">
            Password must be at least 8 characters
          </Field.Message>
        </Field>
      );

      const input = screen.getByLabelText('Password');
      const message = screen.getByRole('alert');
      
      expect(input).toHaveAttribute('aria-describedby', 'password-error');
      expect(message).toHaveAttribute('id', 'password-error');
    });
  });

  describe('Ref forwarding', () => {
    it('forwards ref to Field container', () => {
      const ref = React.createRef<HTMLDivElement>();
      renderWithTheme(
        <Field ref={ref}>
          <div>Content</div>
        </Field>
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('forwards ref to Field.Label', () => {
      const ref = React.createRef<HTMLLabelElement>();
      renderWithTheme(
        <Field>
          <Field.Label ref={ref}>Label</Field.Label>
        </Field>
      );
      expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    });

    it('forwards ref to Field.Message', () => {
      const ref = React.createRef<HTMLDivElement>();
      renderWithTheme(
        <Field>
          <Field.Message ref={ref}>Message</Field.Message>
        </Field>
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Complete field examples', () => {
    it('renders complete default field example', () => {
      renderWithTheme(
        <Field state="default">
          <Field.Label htmlFor="email">Email Address</Field.Label>
          <Input id="email" type="email" placeholder="Enter your email" />
          <Field.Message>Please enter a valid email address</Field.Message>
        </Field>
      );

      expect(screen.getByText('Email Address')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
      
      const message = screen.getByText('Please enter a valid email address');
      expect(message.className).toContain('messageDefault');
    });

    it('renders complete error field example', () => {
      renderWithTheme(
        <Field state="error">
          <Field.Label htmlFor="password">Password</Field.Label>
          <Input id="password" type="password" error />
          <Field.Message>Password must be at least 8 characters</Field.Message>
        </Field>
      );

      expect(screen.getByText('Password')).toBeInTheDocument();
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
      expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
      
      const message = screen.getByText('Password must be at least 8 characters');
      expect(message.className).toContain('messageError');
    });
  });
});