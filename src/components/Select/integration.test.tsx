import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';
import { Field } from '../Field';

describe('Select Integration', () => {
  const defaultOptions = (
    <>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
    </>
  );

  it('integrates with Field component', () => {
    render(
      <Field>
        <Field.Label htmlFor="test-select">Choose Option</Field.Label>
        <Select id="test-select" data-testid="select">
          {defaultOptions}
        </Select>
        <Field.Message>Please select an option</Field.Message>
      </Field>
    );

    const label = screen.getByText('Choose Option');
    const select = screen.getByTestId('select');
    const message = screen.getByText('Please select an option');

    expect(label).toBeInTheDocument();
    expect(select).toBeInTheDocument();
    expect(message).toBeInTheDocument();
    expect(label).toHaveAttribute('for', 'test-select');
    expect(select).toHaveAttribute('id', 'test-select');
  });

  it('works with Field error state', () => {
    render(
      <Field state="error">
        <Field.Label htmlFor="error-select">Choose Option</Field.Label>
        <Select id="error-select" error data-testid="select">
          {defaultOptions}
        </Select>
        <Field.Message>This field is required</Field.Message>
      </Field>
    );

    const message = screen.getByText('This field is required');
    const select = screen.getByTestId('select');

    expect(message).toBeInTheDocument();
    expect(select).toBeInTheDocument();
  });

  it('supports accessibility with Field context', () => {
    render(
      <Field>
        <Field.Label htmlFor="accessible-select">
          Country Selection
        </Field.Label>
        <Select 
          id="accessible-select"
          aria-describedby="country-help"
          data-testid="select"
        >
          <option value="">Choose a country</option>
          <option value="us">United States</option>
          <option value="ca">Canada</option>
        </Select>
        <Field.Message id="country-help">
          Select your current country of residence
        </Field.Message>
      </Field>
    );

    const select = screen.getByTestId('select');
    const label = screen.getByText('Country Selection');
    const helpText = screen.getByText('Select your current country of residence');

    expect(select).toHaveAttribute('aria-describedby', 'country-help');
    expect(select).toHaveAttribute('id', 'accessible-select');
    expect(label).toHaveAttribute('for', 'accessible-select');
    expect(helpText).toHaveAttribute('id', 'country-help');
  });

  it('maintains focus behavior within Field wrapper', async () => {
    const user = userEvent.setup();
    const handleFocus = vi.fn();
    const handleBlur = vi.fn();

    render(
      <Field>
        <Field.Label htmlFor="focus-select">Test Select</Field.Label>
        <Select 
          id="focus-select"
          onFocus={handleFocus}
          onBlur={handleBlur}
          data-testid="select"
        >
          {defaultOptions}
        </Select>
      </Field>
    );

    const select = screen.getByTestId('select');

    await user.click(select);
    expect(handleFocus).toHaveBeenCalledTimes(1);

    await user.tab();
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('works with controlled Select in Field', async () => {
    const user = userEvent.setup();
    const ControlledSelectTest = () => {
      const [value, setValue] = React.useState('');

      return (
        <Field>
          <Field.Label htmlFor="controlled-select">Controlled</Field.Label>
          <Select
            id="controlled-select"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            data-testid="select"
          >
            <option value="">Choose option</option>
            {defaultOptions}
          </Select>
          <Field.Message>Current value: {value || 'none'}</Field.Message>
        </Field>
      );
    };

    render(<ControlledSelectTest />);

    const select = screen.getByTestId('select');
    const message = screen.getByText('Current value: none');

    expect(select).toHaveValue('');
    expect(message).toBeInTheDocument();

    await user.selectOptions(select, 'option2');

    expect(select).toHaveValue('option2');
    expect(screen.getByText('Current value: option2')).toBeInTheDocument();
  });
});