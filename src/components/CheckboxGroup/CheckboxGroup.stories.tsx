import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { CheckboxGroup } from './CheckboxGroup';
import { CheckboxButton } from '../CheckboxButton';
import { Field } from '../Field';
import { defaultTheme } from '@/theme/default';

const meta: Meta<typeof CheckboxGroup> = {
  title: 'Components/CheckboxGroup',
  component: CheckboxGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className={defaultTheme}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: {
      control: 'object',
      description: 'The currently selected value(s)',
    },
    defaultValue: {
      control: 'object',
      description: 'The default selected value(s) for uncontrolled mode',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the entire group is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether selection is required',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;


export const MultipleSelection: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
        <CheckboxButton value="option3" text="Option 3" />
      </div>
    </CheckboxGroup>
  ),
  args: {
    defaultValue: ['option1', 'option2'],
  },
};

export const Controlled: Story = {
  render: function ControlledRender(args) {
    const [value, setValue] = useState(['option2']);
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <p>Selected: {Array.isArray(value) ? value.join(', ') : value}</p>
        <CheckboxGroup {...args} value={value} onChange={(value) => setValue(value)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <CheckboxButton value="option1" text="Option 1" />
            <CheckboxButton value="option2" text="Option 2" />
            <CheckboxButton value="option3" text="Option 3" />
          </div>
        </CheckboxGroup>
      </div>
    );
  },
  args: {
  },
};

export const Disabled: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
        <CheckboxButton value="option3" text="Option 3" />
      </div>
    </CheckboxGroup>
  ),
  args: {
    disabled: true,
    defaultValue: ['option1'],
  },
};

export const HorizontalLayout: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
        <CheckboxButton value="option3" text="Option 3" />
      </div>
    </CheckboxGroup>
  ),
  args: {
    defaultValue: ['option2'],
  },
};

export const InField: Story = {
  render: (args) => (
    <Field>
      <Field.Label>Choose options</Field.Label>
      <CheckboxGroup {...args}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <CheckboxButton value="option1" text="Option 1" />
          <CheckboxButton value="option2" text="Option 2" />
          <CheckboxButton value="option3" text="Option 3" />
        </div>
      </CheckboxGroup>
    </Field>
  ),
  args: {
    required: true,
  },
};

export const WithError: Story = {
  render: (args) => (
    <Field state="error">
      <Field.Label>Choose options</Field.Label>
      <CheckboxGroup {...args}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <CheckboxButton value="option1" text="Option 1" />
          <CheckboxButton value="option2" text="Option 2" />
          <CheckboxButton value="option3" text="Option 3" />
        </div>
      </CheckboxGroup>
      <Field.Message>Please select at least one option</Field.Message>
    </Field>
  ),
  args: {
    required: true,
  },
};