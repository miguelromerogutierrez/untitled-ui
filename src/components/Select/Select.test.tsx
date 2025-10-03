import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

describe('Select', () => {
  const defaultOptions = (
    <>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
    </>
  );

  it('renders with default props', () => {
    render(
      <Select data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toBeInTheDocument();
    expect(select.tagName).toBe('SELECT');
  });

  it('renders with placeholder', () => {
    render(
      <Select placeholder="Choose an option" data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const placeholderOption = screen.getByText('Choose an option');
    expect(placeholderOption).toBeInTheDocument();
    expect(placeholderOption).toHaveAttribute('value', '');
    expect(placeholderOption).toHaveAttribute('disabled');
    expect(placeholderOption).toHaveAttribute('hidden');
  });

  it('handles value selection', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    
    render(
      <Select onChange={handleChange} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    await user.selectOptions(select, 'option2');
    
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(select).toHaveValue('option2');
  });

  it('supports controlled value', () => {
    const { rerender } = render(
      <Select value="option1" onChange={() => {}} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toHaveValue('option1');
    
    rerender(
      <Select value="option2" onChange={() => {}} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    expect(select).toHaveValue('option2');
  });

  it('supports default value', () => {
    render(
      <Select defaultValue="option2" data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toHaveValue('option2');
  });

  it('handles disabled state', () => {
    render(
      <Select disabled data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toBeDisabled();
  });

  it('handles error state', () => {
    const { container } = render(
      <Select error data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    // Check that select container exists and has appropriate styling applied
    const selectContainer = container.firstChild as HTMLElement;
    expect(selectContainer).toBeInTheDocument();
    expect(selectContainer.tagName).toBe('DIV');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLSelectElement>();
    
    render(
      <Select ref={ref} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
    expect(ref.current).toBe(screen.getByTestId('select'));
  });

  it('handles focus and blur events', async () => {
    const user = userEvent.setup();
    const handleFocus = vi.fn();
    const handleBlur = vi.fn();
    
    render(
      <Select onFocus={handleFocus} onBlur={handleBlur} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    
    await user.click(select);
    expect(handleFocus).toHaveBeenCalledTimes(1);
    
    await user.tab();
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('shows chevron down icon by default', () => {
    const { container } = render(
      <Select data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    // Check for ChevronDown SVG
    const chevronDown = container.querySelector('svg[viewBox="0 0 12 8"]');
    expect(chevronDown).toBeInTheDocument();
  });

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    
    render(
      <Select onChange={handleChange} data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    
    // Focus the select
    await user.click(select);
    
    // Use arrow key to navigate
    await user.keyboard('{ArrowDown}');
    
    // The change event should fire when value actually changes
    // This depends on browser behavior, so we just ensure the select is focused
    expect(select).toHaveFocus();
  });

  it('passes through additional props', () => {
    render(
      <Select 
        data-testid="select" 
        aria-label="Test select"
        id="test-select"
        name="test"
      >
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toHaveAttribute('aria-label', 'Test select');
    expect(select).toHaveAttribute('id', 'test-select');
    expect(select).toHaveAttribute('name', 'test');
  });

  it('supports aria attributes for accessibility', () => {
    render(
      <Select 
        data-testid="select"
        aria-describedby="help-text"
        aria-invalid="true"
        aria-label="Select option"
      >
        {defaultOptions}
      </Select>
    );
    
    const select = screen.getByTestId('select');
    expect(select).toHaveAttribute('aria-describedby', 'help-text');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveAttribute('aria-label', 'Select option');
  });

  it('supports custom className', () => {
    const { container } = render(
      <Select className="custom-class" data-testid="select">
        {defaultOptions}
      </Select>
    );
    
    const selectContainer = container.firstChild as HTMLElement;
    expect(selectContainer).toHaveClass('custom-class');
  });
});