import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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

describe('ListItem Component', () => {
  it('renders children correctly', () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1">Item Content</ListItem>
      </List>
    );
    
    expect(screen.getByText('Item Content')).toBeInTheDocument();
  });

  it('calls onSelect when clicked', () => {
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1">Item Content</ListItem>
      </List>
    );
    
    fireEvent.click(screen.getByRole('listitem'));
    expect(onSelect).toHaveBeenCalledWith('item-1');
  });

  it('handles Enter key press', () => {
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1">Item Content</ListItem>
      </List>
    );
    
    const item = screen.getByRole('listitem');
    fireEvent.keyDown(item, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('item-1');
  });

  it('handles Space key press', () => {
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1">Item Content</ListItem>
      </List>
    );
    
    const item = screen.getByRole('listitem');
    fireEvent.keyDown(item, { key: ' ' });
    expect(onSelect).toHaveBeenCalledWith('item-1');
  });

  it('does not call onSelect when disabled', () => {
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1" disabled>Item Content</ListItem>
      </List>
    );
    
    const item = screen.getByRole('listitem');
    fireEvent.click(item);
    fireEvent.keyDown(item, { key: 'Enter' });
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('applies disabled state correctly', () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1" disabled>Item Content</ListItem>
      </List>
    );
    
    const item = screen.getByRole('listitem');
    expect(item).toBeDisabled();
    expect(item).toHaveAttribute('aria-disabled', 'true');
  });

  it('applies custom className', () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1" className="custom-item">Item Content</ListItem>
      </List>
    );
    
    const item = screen.getByRole('listitem');
    expect(item).toHaveClass('custom-item');
  });

  it('forwards additional props', () => {
    renderWithTheme(
      <List>
        <ListItem value="item-1" data-testid="test-item">Item Content</ListItem>
      </List>
    );
    
    expect(screen.getByTestId('test-item')).toBeInTheDocument();
  });

  it('calls custom onClick handler', () => {
    const onClick = vi.fn();
    const onSelect = vi.fn();
    renderWithTheme(
      <List onSelect={onSelect}>
        <ListItem value="item-1" onClick={onClick}>Item Content</ListItem>
      </List>
    );
    
    fireEvent.click(screen.getByRole('listitem'));
    expect(onClick).toHaveBeenCalled();
    expect(onSelect).toHaveBeenCalledWith('item-1');
  });
});