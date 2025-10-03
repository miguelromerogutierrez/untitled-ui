import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { List, ListItem } from './index';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('List Component', () => {
  it('renders children correctly', () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1">Item 1</ListItem>
        <ListItem value="item-2">Item 2</ListItem>
      </List>
    );
    
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('calls onSelect when an item is clicked', () => {
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1">Item 1</ListItem>
        <ListItem value="item-2">Item 2</ListItem>
      </List>
    );
    
    fireEvent.click(screen.getByText('Item 1'));
    expect(onSelect).toHaveBeenCalledWith('item-1');
  });

  it('handles keyboard navigation correctly', async () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1">Item 1</ListItem>
        <ListItem value="item-2">Item 2</ListItem>
        <ListItem value="item-3">Item 3</ListItem>
      </List>
    );
    
    const list = screen.getByRole('list');
    const items = screen.getAllByRole('listitem');
    
    // Focus the first item
    items[0].focus();
    
    // Press ArrowDown
    fireEvent.keyDown(list, { key: 'ArrowDown' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[1]);
    });
    
    // Press ArrowUp
    fireEvent.keyDown(list, { key: 'ArrowUp' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[0]);
    });
  });

  it('handles Home and End keys', async () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1">Item 1</ListItem>
        <ListItem value="item-2">Item 2</ListItem>
        <ListItem value="item-3">Item 3</ListItem>
      </List>
    );
    
    const list = screen.getByRole('list');
    const items = screen.getAllByRole('listitem');
    
    // Press End
    fireEvent.keyDown(list, { key: 'End' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[2]);
    });
    
    // Press Home
    fireEvent.keyDown(list, { key: 'Home' });
    await waitFor(() => {
      expect(document.activeElement).toBe(items[0]);
    });
  });

  it('applies custom className', () => {
    renderWithTheme(
      <List className="custom-list">
        <ListItem value="item-1">Item 1</ListItem>
      </List>
    );
    
    const list = screen.getByRole('list');
    expect(list).toHaveClass('custom-list');
  });

  it('forwards additional props', () => {
    renderWithTheme(
      <List data-testid="test-list">
        <ListItem value="item-1">Item 1</ListItem>
      </List>
    );
    
    expect(screen.getByTestId('test-list')).toBeInTheDocument();
  });
});