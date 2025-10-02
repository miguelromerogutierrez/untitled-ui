import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';
import { Field } from '../Field';
import { defaultTheme } from '@/theme/default';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'error'],
    },
    error: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
  },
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

const defaultOptions = (
  <>
    <option value="option1">Option 1</option>
    <option value="option2">Option 2</option>
    <option value="option3">Option 3</option>
    <option value="option4">Option 4</option>
  </>
);

const countryOptions = (
  <>
    <option value="us">United States</option>
    <option value="ca">Canada</option>
    <option value="uk">United Kingdom</option>
    <option value="fr">France</option>
    <option value="de">Germany</option>
    <option value="jp">Japan</option>
    <option value="au">Australia</option>
  </>
);

export const Default: Story = {
  args: {
    children: defaultOptions,
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Choose an option',
    children: defaultOptions,
  },
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: 'option2',
    children: defaultOptions,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'option1',
    children: defaultOptions,
  },
};

export const ErrorState: Story = {
  args: {
    error: true,
    defaultValue: 'option1',
    children: defaultOptions,
  },
};

export const ErrorVariant: Story = {
  args: {
    variant: 'error',
    defaultValue: 'option1',
    children: defaultOptions,
  },
};

export const Countries: Story = {
  args: {
    placeholder: 'Select a country',
    children: countryOptions,
  },
};

export const WithFieldWrapper: Story = {
  render: (args) => (
    <Field>
      <Field.Label htmlFor="select-field">Country</Field.Label>
      <Select id="select-field" {...args}>
        {countryOptions}
      </Select>
      <Field.Message>Please select your country</Field.Message>
    </Field>
  ),
  args: {
    placeholder: 'Select a country',
  },
};

export const WithFieldError: Story = {
  render: (args) => (
    <Field state="error">
      <Field.Label htmlFor="select-error">Country</Field.Label>
      <Select id="select-error" error {...args}>
        {countryOptions}
      </Select>
      <Field.Message>Please select a valid country</Field.Message>
    </Field>
  ),
  args: {
    placeholder: 'Select a country',
  },
};

export const WithFieldDisabled: Story = {
  render: (args) => (
    <Field>
      <Field.Label htmlFor="select-disabled">Country</Field.Label>
      <Select id="select-disabled" disabled defaultValue="us" {...args}>
        {countryOptions}
      </Select>
      <Field.Message>Country selection is disabled</Field.Message>
    </Field>
  ),
};

export const Accessibility: Story = {
  render: (args) => (
    <Field>
      <Field.Label htmlFor="accessible-select">
        Preferred Language *
      </Field.Label>
      <Select 
        id="accessible-select"
        aria-describedby="language-help"
        aria-required="true"
        {...args}
      >
        <option value="">Choose a language</option>
        <option value="en">English</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="it">Italian</option>
      </Select>
      <Field.Message id="language-help">
        Select your preferred language for communication
      </Field.Message>
    </Field>
  ),
};

export const LongOptions: Story = {
  args: {
    placeholder: 'Select a programming language',
    children: (
      <>
        <option value="javascript">JavaScript</option>
        <option value="typescript">TypeScript</option>
        <option value="python">Python</option>
        <option value="java">Java</option>
        <option value="csharp">C#</option>
        <option value="cpp">C++</option>
        <option value="go">Go</option>
        <option value="rust">Rust</option>
        <option value="swift">Swift</option>
        <option value="kotlin">Kotlin</option>
        <option value="php">PHP</option>
        <option value="ruby">Ruby</option>
      </>
    ),
  },
};

export const InteractionStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <div>
        <label htmlFor="default-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Default State
        </label>
        <Select id="default-select" placeholder="Select an option">
          {defaultOptions}
        </Select>
      </div>
      
      <div>
        <label htmlFor="focused-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Focus State (click to see)
        </label>
        <Select id="focused-select" placeholder="Select an option">
          {defaultOptions}
        </Select>
      </div>
      
      <div>
        <label htmlFor="selected-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Selected State
        </label>
        <Select id="selected-select" defaultValue="option2">
          {defaultOptions}
        </Select>
      </div>
      
      <div>
        <label htmlFor="error-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Error State
        </label>
        <Select id="error-select" error defaultValue="option1">
          {defaultOptions}
        </Select>
      </div>
      
      <div>
        <label htmlFor="disabled-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Disabled State
        </label>
        <Select id="disabled-select" disabled defaultValue="option1">
          {defaultOptions}
        </Select>
      </div>
    </div>
  ),
};