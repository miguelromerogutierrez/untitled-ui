import type { Meta, StoryObj } from '@storybook/react';
import { GroupButtons } from './GroupButtons';
import { defaultTheme } from '@/theme/default/themes.css';

const meta: Meta<typeof GroupButtons> = {
  title: 'Components/GroupButtons',
  component: GroupButtons,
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
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>Button 1</GroupButtons.Button>
      <GroupButtons.Button>Button 2</GroupButtons.Button>
      <GroupButtons.Button>Button 3</GroupButtons.Button>
    </GroupButtons>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>
        <span>◐</span>
        Radio 1
      </GroupButtons.Button>
      <GroupButtons.Button>
        <span>◐</span>
        Radio 2
      </GroupButtons.Button>
      <GroupButtons.Button>
        <span>◐</span>
        Radio 3
      </GroupButtons.Button>
    </GroupButtons>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button aria-label="Previous">←</GroupButtons.Button>
      <GroupButtons.Button aria-label="Add">+</GroupButtons.Button>
      <GroupButtons.Button aria-label="Next">→</GroupButtons.Button>
    </GroupButtons>
  ),
};

export const Mixed: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>Text Only</GroupButtons.Button>
      <GroupButtons.Button>
        <span>★</span>
        With Icon
      </GroupButtons.Button>
      <GroupButtons.Button aria-label="Settings">⚙️</GroupButtons.Button>
    </GroupButtons>
  ),
};

export const TwoButtons: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>Left</GroupButtons.Button>
      <GroupButtons.Button>Right</GroupButtons.Button>
    </GroupButtons>
  ),
};

export const ManyButtons: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>One</GroupButtons.Button>
      <GroupButtons.Button>Two</GroupButtons.Button>
      <GroupButtons.Button>Three</GroupButtons.Button>
      <GroupButtons.Button>Four</GroupButtons.Button>
      <GroupButtons.Button>Five</GroupButtons.Button>
    </GroupButtons>
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <GroupButtons>
      <GroupButtons.Button>Active</GroupButtons.Button>
      <GroupButtons.Button disabled>Disabled</GroupButtons.Button>
      <GroupButtons.Button>Active</GroupButtons.Button>
    </GroupButtons>
  ),
};