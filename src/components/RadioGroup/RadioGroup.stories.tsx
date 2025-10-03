import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { RadioGroup } from './RadioGroup';
import { RadioButton } from '../RadioButton';
import { Field } from '../Field';
import { defaultTheme } from '@/theme/default/themes.css';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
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
      control: 'text',
      description: 'The currently selected value',
    },
    defaultValue: {
      control: 'text',
      description: 'The default selected value for uncontrolled mode',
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

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
        <RadioButton value="option3" text="Option 3" />
      </div>
    </RadioGroup>
  ),
  args: {
    defaultValue: 'option1',
  },
};

export const Controlled: Story = {
  render: function ControlledRender(args) {
    const [value, setValue] = useState('option2');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <p>Selected: {value}</p>
        <RadioGroup {...args} value={value} onChange={setValue}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <RadioButton value="option1" text="Option 1" />
            <RadioButton value="option2" text="Option 2" />
            <RadioButton value="option3" text="Option 3" />
          </div>
        </RadioGroup>
      </div>
    );
  },
};

export const Disabled: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
        <RadioButton value="option3" text="Option 3" />
      </div>
    </RadioGroup>
  ),
  args: {
    disabled: true,
    defaultValue: 'option1',
  },
};

export const HorizontalLayout: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <RadioButton value="option1" text="Option 1" />
        <RadioButton value="option2" text="Option 2" />
        <RadioButton value="option3" text="Option 3" />
      </div>
    </RadioGroup>
  ),
  args: {
    defaultValue: 'option2',
  },
};

export const InField: Story = {
  render: (args) => (
    <Field>
      <Field.Label>Choose an option</Field.Label>
      <RadioGroup {...args}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <RadioButton value="option1" text="Option 1" />
          <RadioButton value="option2" text="Option 2" />
          <RadioButton value="option3" text="Option 3" />
        </div>
      </RadioGroup>
    </Field>
  ),
  args: {
    required: true,
  },
};

export const WithError: Story = {
  render: (args) => (
    <Field state="error">
      <Field.Label>Choose an option</Field.Label>
      <RadioGroup {...args}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <RadioButton value="option1" text="Option 1" />
          <RadioButton value="option2" text="Option 2" />
          <RadioButton value="option3" text="Option 3" />
        </div>
      </RadioGroup>
      <Field.Message>Please select an option</Field.Message>
    </Field>
  ),
  args: {
    required: true,
  },
};