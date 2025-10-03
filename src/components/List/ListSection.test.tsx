import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { List, ListItem, ListSection } from './index';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('ListSection Component', () => {
  it('renders children correctly', () => {
    renderWithTheme(
      <List>
        <ListSection>
          <ListItem value="item-1">Item 1</ListItem>
          <ListItem value="item-2">Item 2</ListItem>
        </ListSection>
      </List>
    );
    
    expect(screen.getByRole('group')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('applies border class when not the last section', () => {
    renderWithTheme(
      <List>
        <ListSection>
          <ListItem value="item-1">Item 1</ListItem>
        </ListSection>
        <ListSection>
          <ListItem value="item-2">Item 2</ListItem>
        </ListSection>
      </List>
    );
    
    const groups = screen.getAllByRole('group');
    expect(groups[0]).toHaveClass('list-section-with-border');
    expect(groups[1]).not.toHaveClass('list-section-with-border');
  });

  it('does not apply border class when it is the last section', () => {
    renderWithTheme(
      <List>
        <ListSection isLastSection>
          <ListItem value="item-1">Item 1</ListItem>
        </ListSection>
      </List>
    );
    
    const group = screen.getByRole('group');
    expect(group).not.toHaveClass('list-section-with-border');
  });

  it('applies custom className', () => {
    renderWithTheme(
      <List>
        <ListSection className="custom-section">
          <ListItem value="item-1">Item 1</ListItem>
        </ListSection>
      </List>
    );
    
    const group = screen.getByRole('group');
    expect(group).toHaveClass('custom-section');
  });

  it('forwards additional props', () => {
    renderWithTheme(
      <List>
        <ListSection data-testid="test-section">
          <ListItem value="item-1">Item 1</ListItem>
        </ListSection>
      </List>
    );
    
    expect(screen.getByTestId('test-section')).toBeInTheDocument();
  });

  it('works with multiple sections', () => {
    renderWithTheme(
      <List>
        <ListSection>
          <ListItem value="section1-item1">Section 1 - Item 1</ListItem>
          <ListItem value="section1-item2">Section 1 - Item 2</ListItem>
        </ListSection>
        <ListSection>
          <ListItem value="section2-item1">Section 2 - Item 1</ListItem>
          <ListItem value="section2-item2">Section 2 - Item 2</ListItem>
        </ListSection>
        <ListSection>
          <ListItem value="section3-item1">Section 3 - Item 1</ListItem>
        </ListSection>
      </List>
    );
    
    const groups = screen.getAllByRole('group');
    expect(groups).toHaveLength(3);
    
    // First two sections should have border, last should not
    expect(groups[0]).toHaveClass('list-section-with-border');
    expect(groups[1]).toHaveClass('list-section-with-border');
    expect(groups[2]).not.toHaveClass('list-section-with-border');
  });
});