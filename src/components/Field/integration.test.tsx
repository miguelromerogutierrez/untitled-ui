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

describe('Field Integration - AC10 Example Usage', () => {
  it('renders the exact default example from AC10', () => {
    renderWithTheme(
      <Field state="default">
        <Field.Label htmlFor="email">Email Address</Field.Label>
        <Input id="email" type="email" placeholder="Enter your email" />
        <Field.Message>Please enter a valid email address</Field.Message>
      </Field>
    );

    // Verify all elements are rendered
    expect(screen.getByText('Email Address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();

    // Verify proper association
    const input = screen.getByLabelText('Email Address');
    expect(input).toHaveAttribute('id', 'email');
    expect(input).toHaveAttribute('type', 'email');

    // Verify message styling
    const message = screen.getByText('Please enter a valid email address');
    expect(message.className).toContain('messageDefault');
  });

  it('renders the exact error example from AC10', () => {
    renderWithTheme(
      <Field state="error">
        <Field.Label htmlFor="password">Password</Field.Label>
        <Input id="password" type="password" />
        <Field.Message>Password must be at least 8 characters</Field.Message>
      </Field>
    );

    // Verify all elements are rendered
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();

    // Verify proper association
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('id', 'password');
    expect(input).toHaveAttribute('type', 'password');

    // Verify error message styling
    const message = screen.getByText('Password must be at least 8 characters');
    expect(message.className).toContain('messageError');
  });
});