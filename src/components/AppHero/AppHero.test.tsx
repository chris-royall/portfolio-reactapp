import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from './AppHero';
import * as loggingService from '../../services/logging.service';

describe('AppHero', () => {
  beforeEach(() => {
    vi.spyOn(loggingService, 'LoggingService').mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the name and role', () => {
    render(<Hero openContact={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'Chris Royall' })).toBeInTheDocument();
    expect(screen.getByText('Operations Engineer')).toBeInTheDocument();
  });

  it('links to the projects section', () => {
    render(<Hero openContact={vi.fn()} />);
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects');
  });

  it('opens the contact form and logs "Contact"', async () => {
    const openContact = vi.fn();
    render(<Hero openContact={openContact} />);
    await userEvent.click(screen.getByRole('button', { name: 'Contact' }));
    expect(openContact).toHaveBeenCalledTimes(1);
    expect(loggingService.LoggingService).toHaveBeenCalledWith('Contact');
  });

  it.each([
    ['LinkedIn', 'https://linkedin.com/in/chris-royall', 'Hero: LinkedIn'],
    ['GitHub', 'https://github.com/chris-royall', 'Hero: GitHub'],
  ])('%s link opens in a new tab and logs the click', async (name, url, label) => {
    render(<Hero openContact={vi.fn()} />);
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('href', url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await userEvent.click(link);
    expect(loggingService.LoggingService).toHaveBeenCalledWith(label);
  });
});
