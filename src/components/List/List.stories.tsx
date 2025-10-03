import type { Meta, StoryObj } from '@storybook/react';
import { List, ListItem, ListSection } from './index';
import { defaultTheme } from '@/theme/default/themes.css';

const meta: Meta<typeof List> = {
  title: 'Components/List',
  component: List,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A List component that can contain ListItem and ListSection components. Provides keyboard navigation and accessibility features for dropdown menus and selection interfaces.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className={defaultTheme}>
        <div style={{ width: '300px', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
          <Story />
        </div>
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    onSelect: {
      action: 'selected',
      description: 'Callback function called when an item is selected',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    onSelect: (value: string) => console.log('Selected:', value),
  },
  render: (args) => (
    <List {...args}>
      <ListItem value="item-1">List Item 1</ListItem>
      <ListItem value="item-2">List Item 2</ListItem>
      <ListItem value="item-3">List Item 3</ListItem>
    </List>
  ),
};

export const WithSections: Story = {
  args: {
    onSelect: (value: string) => console.log('Selected:', value),
  },
  render: (args) => (
    <List {...args}>
      <ListSection>
        <ListItem value="section1-item1">Recent Files</ListItem>
        <ListItem value="section1-item2">Downloaded Files</ListItem>
        <ListItem value="section1-item3">Shared Files</ListItem>
      </ListSection>
      <ListSection>
        <ListItem value="section2-item1">Settings</ListItem>
        <ListItem value="section2-item2">Preferences</ListItem>
      </ListSection>
      <ListSection>
        <ListItem value="section3-item1">Help & Support</ListItem>
        <ListItem value="section3-item2">Feedback</ListItem>
        <ListItem value="section3-item3">About</ListItem>
      </ListSection>
    </List>
  ),
};

export const WithDisabledItems: Story = {
  args: {
    onSelect: (value: string) => console.log('Selected:', value),
  },
  render: (args) => (
    <List {...args}>
      <ListItem value="item-1">Available Item</ListItem>
      <ListItem value="item-2" disabled>Disabled Item</ListItem>
      <ListItem value="item-3">Another Available Item</ListItem>
      <ListItem value="item-4" disabled>Another Disabled Item</ListItem>
    </List>
  ),
};

export const LongList: Story = {
  args: {
    onSelect: (value: string) => console.log('Selected:', value),
  },
  render: (args) => (
    <List {...args}>
      {Array.from({ length: 10 }, (_, i) => (
        <ListItem key={i} value={`item-${i + 1}`}>
          List Item {i + 1}
        </ListItem>
      ))}
    </List>
  ),
};

export const MixedContent: Story = {
  args: {
    onSelect: (value: string) => console.log('Selected:', value),
  },
  render: (args) => (
    <List {...args}>
      <ListItem value="single-item">Single Item</ListItem>
      <ListSection>
        <ListItem value="section-item1">📁 Documents</ListItem>
        <ListItem value="section-item2">🖼️ Images</ListItem>
        <ListItem value="section-item3">🎵 Music</ListItem>
      </ListSection>
      <ListItem value="another-single">Another Single Item</ListItem>
      <ListSection>
        <ListItem value="actions-item1">⚙️ Settings</ListItem>
        <ListItem value="actions-item2" disabled>🚫 Disabled Action</ListItem>
      </ListSection>
    </List>
  ),
};