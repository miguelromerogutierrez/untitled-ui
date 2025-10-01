import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InputBase } from './InputBase';

describe('InputBase', () => {
  it('renders with default props', () => {
    render(<InputBase placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
  });

  it('applies error variant when error prop is true', () => {
    render(<InputBase error placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input.className).toContain('variants_error');
  });

  it('applies ghost variant', () => {
    render(<InputBase variant="ghost" placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input.className).toContain('variants_ghost');
  });

  it('applies ghost variant with error (ghost variant ignores error styling)', () => {
    render(<InputBase variant="ghost" error placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input.className).toContain('variants_ghost');
    expect(input.className).not.toContain('variants_error');
  });

  it('handles disabled state', () => {
    render(<InputBase disabled placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input).toBeDisabled();
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    render(<InputBase placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    
    await user.type(input, 'Hello world');
    expect(input).toHaveValue('Hello world');
  });

  it('forwards ref correctly', () => {
    const ref = { current: null };
    render(<InputBase ref={ref} placeholder="Test placeholder" />);
    
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('applies custom className', () => {
    render(<InputBase className="custom-class" placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input).toHaveClass('custom-class');
  });

  it('passes through HTML input attributes', () => {
    render(
      <InputBase 
        placeholder="Test placeholder"
        type="email"
        required
        maxLength={50}
        data-testid="test-input"
      />
    );
    
    const input = screen.getByTestId('test-input');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('required');
    expect(input).toHaveAttribute('maxLength', '50');
  });

  it('supports controlled input', async () => {
    const user = userEvent.setup();
    let value = '';
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      value = e.target.value;
    };
    
    const { rerender } = render(
      <InputBase value={value} onChange={onChange} placeholder="Test placeholder" />
    );
    
    const input = screen.getByPlaceholderText('Test placeholder');
    
    await user.type(input, 'test');
    rerender(<InputBase value="test" onChange={onChange} placeholder="Test placeholder" />);
    
    expect(input).toHaveValue('test');
  });
});