import type { Meta, StoryObj } from '@storybook/react';
import { RadioButton } from './RadioButton';
import { Field } from '../Field';
import { defaultTheme } from '@/theme/default';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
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
      description: 'The value of the radio button',
    },
    text: {
      control: 'text',
      description: 'Optional text label for the radio button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the radio button is disabled',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 'option1',
    text: 'Default Radio Button',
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
    text: 'Disabled Radio Button',
    disabled: true,
  },
};

export const InFieldWithError: Story = {
  render: (args) => (
    <Field state="error">
      <RadioButton value={args.value} {...args} />
      <Field.Message>This field has an error</Field.Message>
    </Field>
  ),
  args: {
    value: 'option1',
    text: 'Radio Button with Error',
  },
};

export const Multiple: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <RadioButton value="option1" text="Option 1" />
      <RadioButton value="option2" text="Option 2" />
      <RadioButton value="option3" text="Option 3" disabled />
    </div>
  ),
};