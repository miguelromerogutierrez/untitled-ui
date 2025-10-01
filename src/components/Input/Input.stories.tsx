import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';
import { InputBase } from '../InputBase';
import { defaultTheme } from '@/theme/default';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className={defaultTheme}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'error'],
    },
    error: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    placeholder: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithSuffix: Story = {
  args: {
    placeholder: 'olivia@untitledui.com',
    suffix: '📧',
  },
};

export const WithPrefix: Story = {
  args: {
    placeholder: 'Enter amount',
    prefix: 'USD ▼',
  },
};

export const WithSuffixAndPrefix: Story = {
  args: {
    placeholder: '0.00',
    suffix: '$',
    prefix: 'USD ▼',
  },
};

export const WithAction: Story = {
  args: {
    placeholder: 'Search...',
    prefix: (
        <button style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
          🔍
        </button>
    ),
  },
};

export const Error: Story = {
  args: {
    placeholder: 'Enter text...',
    error: true,
    suffix: '⚠️',
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Enter text...',
    disabled: true,
    suffix: '📧',
    prefix: 'USD',
  },
};

export const CustomInput: Story = {
  args: {
    placeholder: 'Custom input...',
    defaultInput: <InputBase variant="ghost" style={{ fontWeight: 'bold' }} />,
    suffix: '🎨',
  },
};

export const PhoneNumber: Story = {
  args: {
    placeholder: '+1 (555) 000-0000',
    suffix: 'US ▼',
    type: 'tel',
  },
};

export const Currency: Story = {
  args: {
    placeholder: '0.00',
    suffix: '$',
    prefix: 'USD ▼',
    type: 'number',
  },
};