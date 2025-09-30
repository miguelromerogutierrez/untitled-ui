import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { GroupButtons } from './GroupButtons';

describe('GroupButtons', () => {
  it('renders correctly with multiple buttons', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button>Button 1</GroupButtons.Button>
        <GroupButtons.Button>Button 2</GroupButtons.Button>
        <GroupButtons.Button>Button 3</GroupButtons.Button>
      </GroupButtons>
    );

    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByText('Button 1')).toBeInTheDocument();
    expect(screen.getByText('Button 2')).toBeInTheDocument();
    expect(screen.getByText('Button 3')).toBeInTheDocument();
  });

  it('applies correct accessibility attributes', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button>Button 1</GroupButtons.Button>
        <GroupButtons.Button>Button 2</GroupButtons.Button>
      </GroupButtons>
    );

    const container = screen.getByRole('tablist');
    expect(container).toBeInTheDocument();
    expect(container.tagName).toBe('DIV');
  });

  it('handles button clicks correctly', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <GroupButtons>
        <GroupButtons.Button onClick={handleClick}>Clickable</GroupButtons.Button>
        <GroupButtons.Button>Other</GroupButtons.Button>
      </GroupButtons>
    );

    await user.click(screen.getByText('Clickable'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('supports disabled buttons', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button disabled>Disabled</GroupButtons.Button>
        <GroupButtons.Button>Enabled</GroupButtons.Button>
      </GroupButtons>
    );

    const disabledButton = screen.getByText('Disabled');
    const enabledButton = screen.getByText('Enabled');

    expect(disabledButton).toBeDisabled();
    expect(enabledButton).not.toBeDisabled();
  });

  it('supports text with icons', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button>
          <span>★</span>
          Star
        </GroupButtons.Button>
      </GroupButtons>
    );

    expect(screen.getByText('★')).toBeInTheDocument();
    expect(screen.getByText('Star')).toBeInTheDocument();
  });

  it('supports icon-only buttons with aria-label', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button aria-label="Previous">←</GroupButtons.Button>
        <GroupButtons.Button aria-label="Next">→</GroupButtons.Button>
      </GroupButtons>
    );

    expect(screen.getByLabelText('Previous')).toBeInTheDocument();
    expect(screen.getByLabelText('Next')).toBeInTheDocument();
  });

  it('forwards refs correctly', () => {
    const containerRef = vi.fn();
    const buttonRef = vi.fn();

    render(
      <GroupButtons ref={containerRef}>
        <GroupButtons.Button ref={buttonRef}>Button</GroupButtons.Button>
      </GroupButtons>
    );

    expect(containerRef).toHaveBeenCalled();
    expect(buttonRef).toHaveBeenCalled();
  });

  it('accepts custom props', () => {
    render(
      <GroupButtons data-testid="group" style={{ margin: '10px' }}>
        <GroupButtons.Button data-testid="button" id="custom-button">
          Custom
        </GroupButtons.Button>
      </GroupButtons>
    );

    const container = screen.getByTestId('group');
    const button = screen.getByTestId('button');

    expect(container).toHaveStyle({ margin: '10px' });
    expect(button).toHaveAttribute('id', 'custom-button');
  });

  it('accepts custom className', () => {
    render(
      <GroupButtons className="custom-group">
        <GroupButtons.Button className="custom-button">Test</GroupButtons.Button>
      </GroupButtons>
    );

    const container = screen.getByRole('tablist');
    const button = screen.getByText('Test');

    expect(container).toHaveClass('custom-group');
    expect(button).toHaveClass('custom-button');
  });

  it('renders single button correctly', () => {
    render(
      <GroupButtons>
        <GroupButtons.Button>Single</GroupButtons.Button>
      </GroupButtons>
    );

    expect(screen.getByText('Single')).toBeInTheDocument();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  it('renders many buttons correctly', () => {
    const buttons = Array.from({ length: 5 }, (_, i) => `Button ${i + 1}`);

    render(
      <GroupButtons>
        {buttons.map((text) => (
          <GroupButtons.Button key={text}>{text}</GroupButtons.Button>
        ))}
      </GroupButtons>
    );

    buttons.forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });
});