import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RadioGroup } from './RadioGroup';
import { RadioButton } from '../RadioButton/RadioButton';

describe('RadioGroup', () => {
  it('renders children correctly', () => {
    render(
      <RadioGroup>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
      </RadioGroup>
    );
    
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('handles controlled value', () => {
    const handleChange = vi.fn();
    render(
      <RadioGroup value="option2" onChange={handleChange}>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
      </RadioGroup>
    );
    
    const option2Input = screen.getByDisplayValue('option2');
    expect(option2Input).toBeChecked();
    
    const option1Label = screen.getByText('Option 1').closest('label');
    fireEvent.click(option1Label!);
    
    expect(handleChange).toHaveBeenCalledWith('option1');
  });

  it('handles uncontrolled mode with defaultValue', () => {
    render(
      <RadioGroup defaultValue="option1">
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
      </RadioGroup>
    );
    
    const option1Input = screen.getByDisplayValue('option1');
    expect(option1Input).toBeChecked();
  });

  it('applies disabled state to children', () => {
    render(
      <RadioGroup disabled>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
      </RadioGroup>
    );
    
    const option1Input = screen.getByDisplayValue('option1');
    const option2Input = screen.getByDisplayValue('option2');
    
    expect(option1Input).toBeDisabled();
    expect(option2Input).toBeDisabled();
  });

  it('handles keyboard navigation', () => {
    const handleChange = vi.fn();
    render(
      <RadioGroup onChange={handleChange}>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
      </RadioGroup>
    );
    
    const radioGroup = screen.getByRole('radiogroup');
    fireEvent.keyDown(radioGroup, { key: 'ArrowDown' });
    
    expect(handleChange).toHaveBeenCalledWith('option1');
  });

  it('applies correct ARIA attributes', () => {
    render(
      <RadioGroup required>
        <RadioButton value="option1" text="Option 1" />
      </RadioGroup>
    );
    
    const radioGroup = screen.getByRole('radiogroup');
    expect(radioGroup).toHaveAttribute('aria-required', 'true');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <RadioGroup ref={ref}>
        <RadioButton value="option1" text="Option 1" />
      </RadioGroup>
    );
    
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});