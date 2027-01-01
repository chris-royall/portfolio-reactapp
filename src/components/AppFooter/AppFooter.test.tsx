import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from './AppFooter';
import * as loggingService from '../../services/logging.service';

describe('AppFooter', () => {
  beforeEach(() => {
    vi.spyOn(loggingService, 'LoggingService').mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the author name', () => {
    render(<Footer openContact={vi.fn()} />);
    expect(screen.getByText(/christopher royall/i)).toBeInTheDocument();
  });

  it('renders the Privacy Policy link', () => {
    render(<Footer openContact={vi.fn()} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
  });

  it('Privacy Policy link opens in a new tab', () => {
    render(<Footer openContact={vi.fn()} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('target', '_blank');
  });

  it.each([
    ['LinkedIn', 'https://linkedin.com/in/chris-royall', 'Footer: LinkedIn'],
    ['GitHub', 'https://github.com/chris-royall', 'Footer: GitHub'],
  ])('%s link opens in a new tab and logs the click', async (name, url, label) => {
    render(<Footer openContact={vi.fn()} />);
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('href', url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await userEvent.click(link);
    expect(loggingService.LoggingService).toHaveBeenCalledWith(label);
  });

  it('opens the contact form and logs the click', async () => {
    const openContact = vi.fn();
    render(<Footer openContact={openContact} />);
    await userEvent.click(screen.getByRole('button', { name: 'Contact' }));
    expect(openContact).toHaveBeenCalledTimes(1);
    expect(loggingService.LoggingService).toHaveBeenCalledWith('Footer: Contact');
  });
});
