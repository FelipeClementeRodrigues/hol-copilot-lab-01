import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

vi.mock('./components/HomePage', () => ({
  default: () => <div>HomePage</div>
}));

vi.mock('./components/ProductsPage', () => ({
  default: () => <div>ProductsPage</div>
}));

vi.mock('./components/LoginPage', () => ({
  default: () => <div>LoginPage</div>
}));

vi.mock('./components/AdminPage', () => ({
  default: () => <div>AdminPage</div>
}));

vi.mock('./components/CartPage', () => ({
  default: () => <div>CartPage</div>
}));

describe('App', () => {
  it('renders the application shell with routes', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText('HomePage')).toBeInTheDocument();
  });
});
