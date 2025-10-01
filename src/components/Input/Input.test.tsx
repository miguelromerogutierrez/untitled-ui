import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { InputBase } from '../InputBase';

describe('Input', () => {
  it('renders with default props', () => {
    render(<Input placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
  });

  it('uses InputBase with ghost variant by default', () => {
    render(<Input placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    expect(input.className).toContain('variants_ghost');
  });

  it('renders suffix element', () => {
    render(<Input placeholder="Test placeholder" suffix="$" />);
    
    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
  });

  it('renders prefix element', () => {
    render(<Input placeholder="Test placeholder" prefix="USD" />);
    
    expect(screen.getByText('USD')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
  });

  it('renders both suffix and prefix elements', () => {
    render(<Input placeholder="Test placeholder" suffix="$" prefix="USD" />);
    
    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByText('USD')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
  });

  it('applies error variant', () => {
    const { container } = render(<Input error placeholder="Test placeholder" />);
    
    const inputContainer = container.firstChild as HTMLElement;
    expect(inputContainer.className).toContain('variants_error');
  });

  it('applies disabled state', () => {
    const { container } = render(<Input disabled placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    const inputContainer = container.firstChild as HTMLElement;
    
    expect(input).toBeDisabled();
    expect(inputContainer.className).toContain('variants_disabled');
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    render(<Input placeholder="Test placeholder" />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    
    await user.type(input, 'Hello world');
    expect(input).toHaveValue('Hello world');
  });

  it('forwards ref correctly', () => {
    const ref = { current: null };
    render(<Input ref={ref} placeholder="Test placeholder" />);
    
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('uses custom default input when provided', () => {
    const customInput = <InputBase variant="ghost" data-testid="custom-input" />;
    render(<Input defaultInput={customInput} placeholder="Test placeholder" />);
    
    const input = screen.getByTestId('custom-input');
    expect(input).toBeInTheDocument();
  });

  it('handles onChange events', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input placeholder="Test placeholder" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('Test placeholder');
    
    await user.type(input, 'test');
    expect(handleChange).toHaveBeenCalled();
  });

  it('passes through HTML input attributes', () => {
    render(
      <Input 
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

  it('applies custom className to container', () => {
    const { container } = render(<Input className="custom-class" placeholder="Test placeholder" />);
    
    const inputContainer = container.firstChild as HTMLElement;
    expect(inputContainer).toHaveClass('custom-class');
  });

  it('supports controlled input', async () => {
    const user = userEvent.setup();
    let value = '';
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      value = e.target.value;
    };
    
    const { rerender } = render(
      <Input value={value} onChange={onChange} placeholder="Test placeholder" />
    );
    
    const input = screen.getByPlaceholderText('Test placeholder');
    
    await user.type(input, 'test');
    rerender(<Input value="test" onChange={onChange} placeholder="Test placeholder" />);
    
    expect(input).toHaveValue('test');
  });

  it('maintains focus behavior within container', () => {
    const { container } = render(<Input placeholder="Test placeholder" suffix="$" />);
    
    const inputContainer = container.firstChild as HTMLElement;
    const input = screen.getByPlaceholderText('Test placeholder');
    
    input.focus();
    expect(inputContainer.className).toContain('container');
  });
});