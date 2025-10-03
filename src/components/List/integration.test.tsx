import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { List, ListItem, ListSection } from '../index';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('List Integration Tests', () => {
  it('works with complex nested structure and keyboard navigation', async () => {
    const onSelect = vi.fn();
    
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListSection>
          <ListItem value="section1-item1">Section 1 - Item 1</ListItem>
          <ListItem value="section1-item2">Section 1 - Item 2</ListItem>
        </ListSection>
        <ListSection>
          <ListItem value="section2-item1">Section 2 - Item 1</ListItem>
          <ListItem value="section2-item2" disabled>Section 2 - Item 2 (Disabled)</ListItem>
          <ListItem value="section2-item3">Section 2 - Item 3</ListItem>
        </ListSection>
      </List>
    );

    // Verify all items are rendered
    expect(screen.getByText('Section 1 - Item 1')).toBeInTheDocument();
    expect(screen.getByText('Section 1 - Item 2')).toBeInTheDocument();
    expect(screen.getByText('Section 2 - Item 1')).toBeInTheDocument();
    expect(screen.getByText('Section 2 - Item 2 (Disabled)')).toBeInTheDocument();
    expect(screen.getByText('Section 2 - Item 3')).toBeInTheDocument();

    // Test selection
    fireEvent.click(screen.getByText('Section 1 - Item 1'));
    expect(onSelect).toHaveBeenCalledWith('section1-item1');

    // Test disabled item doesn't trigger selection
    fireEvent.click(screen.getByText('Section 2 - Item 2 (Disabled)'));
    expect(onSelect).toHaveBeenCalledTimes(1); // Should still be 1

    // Test keyboard navigation
    const list = screen.getByRole('list');
    const items = screen.getAllByRole('listitem');
    
    // Focus first item and navigate with keyboard
    items[0].focus();
    
    // Navigate down through all items
    fireEvent.keyDown(list, { key: 'ArrowDown' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[1]);
    });
    
    fireEvent.keyDown(list, { key: 'ArrowDown' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[2]);
    });
    
    // Test selection via keyboard
    fireEvent.keyDown(document.activeElement!, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('section2-item1');
  });

  it('properly applies border styling to sections', () => {
    renderWithTheme(
      <List>
        <ListSection>
          <ListItem value="item1">Item 1</ListItem>
          <ListItem value="item2">Item 2</ListItem>
        </ListSection>
        <ListSection>
          <ListItem value="item3">Item 3</ListItem>
        </ListSection>
      </List>
    );

    const sections = screen.getAllByRole('group');
    
    // First section should have border class (not last section)
    expect(sections[0]).toHaveClass('list-section-with-border');
    
    // Last section should not have border class
    expect(sections[1]).not.toHaveClass('list-section-with-border');
  });
});