import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';
import { defaultTheme } from '@/theme/default/themes.css';

// Simple icon components for stories
const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
  </svg>
);

const WarningIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
  </svg>
);

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  decorators: [
    (Story) => (
      <div className={defaultTheme}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible badge component that supports text, icons, and click actions with all theme colors and three sizes (sm, md, lg).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'primary', 'gray', 'success', 'warning', 'error',
        'blueGray', 'blueLight', 'blue', 'indigo', 'purple',
        'pink', 'rose', 'orange'
      ],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
    color: 'gray',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <label>Small</label>
        <Badge size="sm" color="primary">Small</Badge>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <label>Medium</label>
        <Badge size="md" color="primary">Medium</Badge>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <label>Large</label>
        <Badge size="lg" color="primary">Large</Badge>
      </div>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      <Badge color="primary">Primary</Badge>
      <Badge color="gray">Gray</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="error">Error</Badge>
      <Badge color="blue">Blue</Badge>
      <Badge color="indigo">Indigo</Badge>
      <Badge color="purple">Purple</Badge>
      <Badge color="pink">Pink</Badge>
      <Badge color="rose">Rose</Badge>
      <Badge color="orange">Orange</Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    children: <><CheckIcon />Success</>,
    color: 'success',
  },
};


export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Badge color="success"><Badge.Icon aria-label="Success">{<CheckIcon />}</Badge.Icon></Badge>
      <Badge color="warning"><Badge.Icon aria-label="Warning">{<WarningIcon />}</Badge.Icon></Badge>
      <Badge color="primary"><Badge.Icon aria-label="Favorite">{<StarIcon />}</Badge.Icon></Badge>
    </div>
  ),
};

export const Clickable: Story = {
  args: {
    children: 'Clickable Badge',
    color: 'primary',
    onClick: () => alert('Badge clicked!'),
  },
};

export const ClickableWithIcon: Story = {
  args: {
    children: <><WarningIcon />Remove</>,
    color: 'error',
    onClick: () => alert('Remove clicked!'),
  },
};

export const Variations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <strong>Text only:</strong>
        <Badge color="primary">Text</Badge>
        <Badge color="success">Success</Badge>
        <Badge color="error">Error</Badge>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <strong>Icon + Text:</strong>
        <Badge color="primary"><Badge.Icon>{<StarIcon />}</Badge.Icon>Featured</Badge>
        <Badge color="success"><Badge.Icon>{<CheckIcon />}</Badge.Icon>Verified</Badge>
        <Badge color="warning"><Badge.Icon>{<WarningIcon />}</Badge.Icon>Warning</Badge>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <strong>Icon only:</strong>
        <Badge color="primary"><Badge.Icon aria-label="Featured">{<StarIcon />}</Badge.Icon></Badge>
        <Badge color="success"><Badge.Icon aria-label="Verified">{<CheckIcon />}</Badge.Icon></Badge>
        <Badge color="warning"><Badge.Icon aria-label="Warning">{<WarningIcon />}</Badge.Icon></Badge>
      </div>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <strong>Clickable:</strong>
        <Badge color="primary" onClick={() => alert('Primary clicked')}>Click me</Badge>
        <Badge color="success" onClick={() => alert('Icon clicked')}>
          <Badge.Icon>{<CheckIcon />}</Badge.Icon>With Icon
        </Badge>
        <Badge 
          color="error" 
          onClick={() => alert('Icon only clicked')}
          aria-label="Remove"
        ><Badge.Icon>{<WarningIcon />}</Badge.Icon></Badge>
      </div>
    </div>
  ),
};