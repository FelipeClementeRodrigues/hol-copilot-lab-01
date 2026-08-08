import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('renders the welcome message and call to action', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome to the the daily harvest/i)).toBeInTheDocument();
    expect(screen.getByText(/check out our products page for some great deals/i)).toBeInTheDocument();
  });
});
