# Guidelines and best practices for the project

Untitled UI React Components, is a comprehensive design system component library built with React, TypeScript, and Vanilla Extract. This library provides a collection of reusable UI components, design tokens, and utilities for building consistent user interfaces.

## Tools

1. React
2. Typescript
3. Storybook
4. Vitest
5. npm
6. @vanilla-extract/css

## Best practices

### Component Design & Structure

- Use Functional Components and Hooks: Prefer functional components and custom hooks over class components for modern React development.
- Keep Components Small & Focused: Adhere to the Single Responsibility Principle by making components perform a single, specific task.
- Structure Folders by Feature: Organize your files into folders based on features rather than React concepts to improve scalability and maintainability.
- Use Portable & Reusable Components: Create self-contained components that can be easily reused across your application.
- Destructure Props: Use ES6 destructuring to make your component code cleaner and more readable when accessing props.

### Typescript

- Define strict types for props and state: Use TypeScript interfaces or types to clearly define the expected shape of your component's props and state, ensuring type safety.
- Avoid the `any` type: Use specific types whenever possible to maximize the benefits of TypeScript's static analysis.
- Leverage utility types: Utilize TypeScript's built-in utility types like `Partial`, `Readonly`, `Pick`, and `Omit` to simplify type manipulation and enhance code clarity.
- Type event handlers and hooks: Explicitly type event handlers and the arguments/return values of React hooks (e.g., useState, useContext) for better predictability and error prevention.
- Use enums for component variants: Employ enums to define a clear and readable set of possible values for component props, improving maintainability.

### CSS-IN-JS

1. Define a Centralized Theme Object: Create a single, well-structured JavaScript object that holds all theme variables (colors, typography, spacing, breakpoints, etc.).
2. Use the Theme Provider Component: This component injects the theme object into the component tree, making theme variables accessible to all styled components within its scope.
3. Themed Components: Design your components to consume theme variables from the theme provider.
4. Ensure Accessibility: Consider accessibility guidelines when designing themes. Ensure sufficient color contrast, legible typography, and appropriate focus indicators for users with disabilities.
5. Document Your Theming System: Clearly document your theme variables, component styling conventions, and the process for adding new themes or modifying existing ones.

## General Guidelines

1. Ensure to create/update the stories and unit tests when a component is created/update.
2. Every time you need to create styles for components, ensure to follow the guidelines and best practices described in `./VANILLA_EXTRACT_THEME.md`
