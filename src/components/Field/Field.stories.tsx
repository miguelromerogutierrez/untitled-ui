import type { Meta, StoryObj } from '@storybook/react';
import { Field } from './Field';
import { Input } from '../Input';
import { defaultTheme } from '@/theme/default/themes.css';

const meta: Meta<typeof Field> = {
  title: 'Components/Field',
  component: Field,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A Field wrapper component with Label and Message sub-components that provides consistent styling and state management for form fields. Uses React context to communicate state to child components.',
      },
    },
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
    state: {
      control: { type: 'select' },
      options: ['default', 'error'],
      description: 'The state of the field that affects child component styling',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    state: 'default',
  },
  render: (args) => (
    <Field {...args}>
      <Field.Label htmlFor="email">Email Address</Field.Label>
      <Input id="email" type="email" placeholder="Enter your email" />
      <Field.Message>Please enter a valid email address</Field.Message>
    </Field>
  ),
};

export const Error: Story = {
  args: {
    state: 'error',
  },
  render: (args) => (
    <Field {...args}>
      <Field.Label htmlFor="password">Password</Field.Label>
      <Input id="password" type="password" error />
      <Field.Message>Password must be at least 8 characters</Field.Message>
    </Field>
  ),
};

export const WithoutMessage: Story = {
  render: () => (
    <Field>
      <Field.Label htmlFor="username">Username</Field.Label>
      <Input id="username" type="text" placeholder="Enter your username" />
    </Field>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Field can be used without a message component when no additional information is needed.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  render: () => (
    <Field>
      <Input placeholder="Search..." />
      <Field.Message>Type to search for items</Field.Message>
    </Field>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Field can be used without a label when the input is self-explanatory or has a placeholder.',
      },
    },
  },
};

export const MultipleFields: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '400px' }}>
      <Field state="default">
        <Field.Label htmlFor="first-name">First Name</Field.Label>
        <Input id="first-name" type="text" placeholder="Enter your first name" />
        <Field.Message>This field is required</Field.Message>
      </Field>
      
      <Field state="default">
        <Field.Label htmlFor="last-name">Last Name</Field.Label>
        <Input id="last-name" type="text" placeholder="Enter your last name" />
        <Field.Message>This field is required</Field.Message>
      </Field>
      
      <Field state="error">
        <Field.Label htmlFor="email-error">Email Address</Field.Label>
        <Input id="email-error" type="email" placeholder="Enter your email" error />
        <Field.Message>Please enter a valid email address</Field.Message>
      </Field>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multiple fields in a form layout showing both default and error states.',
      },
    },
  },
};

export const WithRichContent: Story = {
  render: () => (
    <Field state="error">
      <Field.Label htmlFor="complex-input">
        Password <span style={{ color: 'red' }}>*</span>
      </Field.Label>
      <Input id="complex-input" type="password" error />
      <Field.Message>
        <strong>Password requirements:</strong>
        <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1rem' }}>
          <li>At least 8 characters</li>
          <li>One uppercase letter</li>
          <li>One number</li>
        </ul>
      </Field.Message>
    </Field>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Field components support rich content including HTML elements and formatting in labels and messages.',
      },
    },
  },
};

export const AccessibilityExample: Story = {
  render: () => (
    <Field state="error">
      <Field.Label htmlFor="accessible-input">
        Email Address
      </Field.Label>
      <Input 
        id="accessible-input" 
        type="email" 
        error
        aria-describedby="email-error"
        aria-invalid="true"
      />
      <Field.Message id="email-error" role="alert">
        Please enter a valid email address
      </Field.Message>
    </Field>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Proper accessibility implementation with ARIA attributes for error messaging and screen reader support.',
      },
    },
  },
};

export const StateComparison: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px' }}>
      <div>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: 'medium' }}>Default State</h3>
        <Field state="default">
          <Field.Label htmlFor="default-example">Email Address</Field.Label>
          <Input id="default-example" type="email" placeholder="Enter your email" />
          <Field.Message>Please enter a valid email address</Field.Message>
        </Field>
      </div>
      
      <div>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: 'medium' }}>Error State</h3>
        <Field state="error">
          <Field.Label htmlFor="error-example">Email Address</Field.Label>
          <Input id="error-example" type="email" placeholder="Enter your email" error />
          <Field.Message>Invalid email address format</Field.Message>
        </Field>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of default and error states showing the visual differences.',
      },
    },
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '400px' }}>
      <Field state="default">
        <Field.Label htmlFor="state-default">Default Field</Field.Label>
        <Input id="state-default" type="text" placeholder="Default state" />
        <Field.Message>This is a default message</Field.Message>
      </Field>
      
      <Field state="error">
        <Field.Label htmlFor="state-error">Error Field</Field.Label>
        <Input id="state-error" type="text" placeholder="Error state" error />
        <Field.Message>This is an error message</Field.Message>
      </Field>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All available Field states with their corresponding message styling.',
      },
    },
  },
};

export const CustomStyling: Story = {
  render: () => (
    <Field className="custom-field" style={{ border: '1px dashed #ccc', padding: '1rem', borderRadius: '4px' }}>
      <Field.Label 
        htmlFor="custom-input" 
        className="custom-label" 
        style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}
      >
        Custom Styled Field
      </Field.Label>
      <Input id="custom-input" type="text" placeholder="Custom styling example" />
      <Field.Message 
        className="custom-message" 
        style={{ fontStyle: 'italic', fontSize: '0.75rem' }}
      >
        This field demonstrates custom styling capabilities
      </Field.Message>
    </Field>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Field components can be customized with additional className and style props while maintaining base functionality.',
      },
    },
  },
};

export const ThemeIntegration: Story = {
  render: () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Field Component with Vanilla Extract Theme</h3>
          <Field state="default">
            <Field.Label htmlFor="theme-example">Email Address</Field.Label>
            <Input id="theme-example" type="email" placeholder="example@domain.com" />
            <Field.Message>Uses theme tokens for consistent styling</Field.Message>
          </Field>
        </div>
        <div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Theme Features</h3>
          <ul style={{ margin: 0, fontSize: '0.875rem', color: '#666' }}>
            <li>Typography: font sizes, weights, and families from theme</li>
            <li>Colors: gray and error color scales</li>
            <li>Spacing: consistent gap and layout spacing</li>
            <li>Context-aware styling based on field state</li>
          </ul>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the Vanilla Extract theme system integration with Field components using design tokens.',
      },
    },
  },
};