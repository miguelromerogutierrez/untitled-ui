import type { Meta, StoryObj } from '@storybook/react';
import { CheckboxButton } from './CheckboxButton';
import { Field } from '../Field';
import { defaultTheme } from '@/theme/default';

const meta: Meta<typeof CheckboxButton> = {
  title: 'Components/CheckboxButton',
  component: CheckboxButton,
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
      description: 'The value of the checkbox button',
    },
    text: {
      control: 'text',
      description: 'Optional text label for the checkbox button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox button is disabled',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Whether the checkbox is in an indeterminate state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 'option1',
    text: 'Default Checkbox Button',
  },
};

export const WithoutText: Story = {
  args: {
    value: 'option1',
  },
};

export const Disabled: Story = {
  args: {
    value: 'option1',
    text: 'Disabled Checkbox Button',
    disabled: true,
  },
};

export const Indeterminate: Story = {
  args: {
    value: 'option1',
    text: 'Indeterminate Checkbox Button',
    indeterminate: true,
  },
};

export const InFieldWithError: Story = {
  render: (args) => (
    <Field state="error">
      <CheckboxButton value={args.value} {...args} />
      <Field.Message>This field has an error</Field.Message>
    </Field>
  ),
  args: {
    value: 'option1',
    text: 'Checkbox Button with Error',
  },
};

export const Multiple: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <CheckboxButton value="option1" text="Option 1" />
      <CheckboxButton value="option2" text="Option 2" />
      <CheckboxButton value="option3" text="Option 3" indeterminate />
      <CheckboxButton value="option4" text="Option 4" disabled />
    </div>
  ),
};