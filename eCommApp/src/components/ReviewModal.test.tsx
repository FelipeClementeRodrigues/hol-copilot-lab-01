import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ReviewModal from './ReviewModal';
import type { Product } from '../types';

const mockProduct: Product = {
  id: '1',
  name: 'Apple',
  price: 3.5,
  description: 'Fresh apple',
  image: 'apple.jpg',
  reviews: [
    { author: 'Ana', comment: 'Great!', date: '2024-01-01T00:00:00.000Z' }
  ],
  inStock: true
};

describe('ReviewModal', () => {
  it('renders nothing when no product is provided', () => {
    const { container } = render(<ReviewModal product={null} onClose={vi.fn()} onSubmit={vi.fn()} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders existing reviews and submits a new review', () => {
    const onClose = vi.fn();
    const onSubmit = vi.fn();

    render(<ReviewModal product={mockProduct} onClose={onClose} onSubmit={onSubmit} />);

    expect(screen.getByText(/reviews for apple/i)).toBeInTheDocument();
    expect(screen.getByText(/ana/i)).toBeInTheDocument();
    expect(screen.getByText(/great/i)).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/your name/i), { target: { value: 'Bob' } });
    fireEvent.change(screen.getByPlaceholderText(/your review/i), { target: { value: 'Loved it' } });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      author: 'Bob',
      comment: 'Loved it'
    }));
  });

  it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn();

    render(<ReviewModal product={mockProduct} onClose={onClose} onSubmit={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /close/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
