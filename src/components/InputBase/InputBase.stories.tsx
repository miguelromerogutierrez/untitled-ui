import type { Meta, StoryObj } from '@storybook/react';
import { InputBase } from './InputBase';
import { defaultTheme } from '@/theme/default/themes.css';

const meta: Meta<typeof InputBase> = {
  title: 'Components/InputBase',
  component: InputBase,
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
    variant: {
      control: { type: 'select' },
      options: ['default', 'error', 'ghost'],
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

export const Error: Story = {
  args: {
    placeholder: 'Enter text...',
    error: true,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Enter text...',
    disabled: true,
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    placeholder: 'Enter text...',
  },
};

export const GhostError: Story = {
  args: {
    variant: 'ghost',
    error: true,
    placeholder: 'Enter text...',
  },
};

export const GhostDisabled: Story = {
  args: {
    variant: 'ghost',
    disabled: true,
    placeholder: 'Enter text...',
  },
};

export const WithValue: Story = {
  args: {
    placeholder: 'Enter text...',
    defaultValue: 'Sample input text',
  },
};