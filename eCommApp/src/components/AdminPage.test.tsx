import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import AdminPage from './AdminPage';

describe('AdminPage', () => {
  it('renders the admin portal and allows setting a sale percentage', () => {
    render(
      <MemoryRouter>
        <AdminPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome to the admin portal/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/set sale percent/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/set sale percent/i), { target: { value: '20' } });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    expect(screen.getByText(/all products are 20% off/i)).toBeInTheDocument();
  });

  it('shows an error for invalid input and resets the sale state', () => {
    render(
      <MemoryRouter>
        <AdminPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/set sale percent/i), { target: { value: 'abc' } });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    expect(screen.getByText(/invalid input/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /end sale/i }));
    expect(screen.getByText(/no sale active/i)).toBeInTheDocument();
  });
});
