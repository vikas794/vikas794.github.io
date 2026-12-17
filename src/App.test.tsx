import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

// Mock hooks
vi.mock('./hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: vi.fn() })
}));

describe('App', () => {
  it('renders the routed home page with document shell', () => {
    render(<App />);

    // AppShell: skip link + main landmark
    expect(screen.getByText('Skip to content')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    // New document chrome
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Vikas Jaiswal/ })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Quick view/ }).length).toBeGreaterThan(0);

    // Home route: the film's single h1 and its scene headings
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toHaveTextContent('How does this work?');
    expect(screen.getByRole('heading', { name: 'What I have built, one case study per card.' })).toBeInTheDocument();
  });
});
