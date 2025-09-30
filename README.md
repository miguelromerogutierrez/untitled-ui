# Untitled UI React Components

A comprehensive design system component library built with React, TypeScript, and Vanilla Extract. This library provides a collection of reusable UI components, design tokens, and utilities for building consistent user interfaces.

## 🚀 Features

- **React 18** with TypeScript for type-safe component development
- **Vanilla Extract** for zero-runtime CSS-in-TypeScript styling
- **Storybook** for component documentation and development
- **Vitest** with React Testing Library for comprehensive testing
- **ESLint** for code quality and consistency
- **Modular architecture** for scalable component management
- **Design tokens** for consistent colors, spacing, and typography
- **Tree-shakeable** build output for optimal bundle sizes

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd untitled-ui-react-components

# Install dependencies
npm install
```

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build the library
npm run build:lib

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Start Storybook
npm run storybook

# Build Storybook
npm run build-storybook

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking
npm run typecheck
```

### Getting Started

1. **Start the development server:**
   ```bash
   npm run dev
   ```
   This will start a development server at `http://localhost:5173` where you can see the components in action.

2. **Launch Storybook for component development:**
   ```bash
   npm run storybook
   ```
   Storybook will be available at `http://localhost:6006` for interactive component development and documentation.

3. **Run tests:**
   ```bash
   npm run test
   ```
   This will run the test suite using Vitest.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Button/         # Example component
│   │   ├── Button.tsx
│   │   ├── Button.css.ts
│   │   ├── Button.test.tsx
│   │   ├── Button.stories.tsx
│   │   └── index.ts
│   └── index.ts        # Component exports
├── tokens/             # Design tokens
│   ├── colors.css.ts   # Color palette
│   ├── spacing.css.ts  # Spacing scale
│   ├── typography.css.ts # Typography tokens
│   └── index.ts        # Token exports
├── utils/              # Utility functions
├── hooks/              # Custom React hooks
├── test/               # Test configuration
│   └── setup.ts
└── index.ts            # Main library entry point
```

## 🎨 Design Tokens

The library includes a comprehensive set of design tokens:

### Colors
- **Primary**: Blue color palette (50-900)
- **Gray**: Neutral color palette (50-900)
- **Success**: Green color palette (50-900)
- **Warning**: Yellow/Orange color palette (50-900)
- **Error**: Red color palette (50-900)

### Typography
- **Font Sizes**: xs, sm, base, lg, xl, 2xl-9xl
- **Font Weights**: thin, light, normal, medium, semibold, bold, etc.
- **Line Heights**: none, tight, snug, normal, relaxed, loose
- **Font Families**: sans, mono

### Spacing
- **Scale**: 0-64 (4px increments with some larger values)

## 🧪 Testing

The project uses Vitest with React Testing Library for testing:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Test Structure

Each component should include:
- Unit tests for component behavior
- Accessibility tests
- Prop validation tests
- Style/class application tests

## 📚 Storybook

Storybook is configured for component development and documentation:

```bash
# Start Storybook development server
npm run storybook

# Build static Storybook
npm run build-storybook
```

### Story Structure

Each component should include stories for:
- Default variants
- All prop combinations
- Different states (hover, focus, disabled, etc.)
- Accessibility documentation

## 🏗️ Building Components

### Component Structure

When creating a new component, follow this structure:

```
src/components/YourComponent/
├── YourComponent.tsx       # React component
├── YourComponent.css.ts    # Vanilla Extract styles
├── YourComponent.test.tsx  # Unit tests
├── YourComponent.stories.tsx # Storybook stories
└── index.ts               # Exports
```

### Using Design Tokens

Import and use design tokens in your Vanilla Extract styles:

```typescript
import { style } from '@vanilla-extract/css';
import { colors, spacing, fontSizes } from '@/tokens';

export const myStyle = style({
  backgroundColor: colors.primary[500],
  padding: spacing[4],
  fontSize: fontSizes.base,
});
```

### Component Template

```typescript
import React from 'react';
import { myStyle } from './MyComponent.css';

export interface MyComponentProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ children, variant = 'primary', ...props }, ref) => {
    return (
      <div ref={ref} className={myStyle} {...props}>
        {children}
      </div>
    );
  }
);

MyComponent.displayName = 'MyComponent';
```

## 🔧 Configuration

### TypeScript

The project uses strict TypeScript configuration with path mapping for clean imports:

```typescript
// Use path aliases in imports
import { Button } from '@/components';
import { colors } from '@/tokens';
```

### ESLint

ESLint is configured with TypeScript and React rules. Run linting with:

```bash
npm run lint
npm run lint:fix
```

### Vite

Vite is configured with:
- React plugin for JSX support
- Vanilla Extract plugin for CSS processing
- Path aliases for clean imports
- Library build mode for distribution

## 📦 Building for Production

```bash
# Build the library
npm run build:lib
```

This creates optimized builds in the `dist/` directory:
- `dist/index.js` - UMD build
- `dist/index.esm.js` - ES modules build
- `dist/index.d.ts` - TypeScript declarations

## 🤝 Contributing

1. Create a new branch for your feature
2. Add your component following the established patterns
3. Write comprehensive tests
4. Add Storybook stories
5. Update documentation as needed
6. Run linting and tests before submitting

## 📄 License

MIT License - see LICENSE file for details.