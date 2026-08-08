import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Product } from '../types';
import ProductsPage from './ProductsPage';
import { CartContext } from '../context/CartContext';

const mockAddToCart = vi.fn();
const mockProducts: Record<string, Product> = {
  'products/apple.json': {
    id: 'apple',
    name: 'Apple',
    price: 2.5,
    description: 'Fresh apple',
    image: 'apple.jpg',
    reviews: [],
    inStock: true
  },
  'products/grapes.json': {
    id: 'grapes',
    name: 'Grapes',
    price: 3.5,
    description: 'Sweet grapes',
    image: 'grapes.jpg',
    reviews: [],
    inStock: false
  },
  'products/orange.json': {
    id: 'orange',
    name: 'Orange',
    price: 4.0,
    description: 'Citrus orange',
    image: 'orange.jpg',
    reviews: [],
    inStock: true
  },
  'products/pear.json': {
    id: 'pear',
    name: 'Pear',
    price: 3.0,
    description: 'Juicy pear',
    image: 'pear.jpg',
    reviews: [],
    inStock: true
  }
};

vi.mock('./Header', () => ({
  default: () => <div>Header</div>
}));

vi.mock('./Footer', () => ({
  default: () => <div>Footer</div>
}));

const mockReviewModal = vi.fn();
vi.mock('./ReviewModal', () => ({
  default: ({ product, onSubmit }: { product: Product | null; onSubmit: (review: { author: string; comment: string; date: string }) => void }) => {
    mockReviewModal(product, onSubmit);
    return (
      <div data-testid="review-modal">
        <button onClick={() => onSubmit({ author: 'Test User', comment: 'Nice!', date: '2024-01-01T00:00:00.000Z' })}>Submit review</button>
      </div>
    );
  }
}));

const renderWithCartContext = () => {
  return render(
    <MemoryRouter>
      <CartContext.Provider value={{ cartItems: [], addToCart: mockAddToCart, clearCart: vi.fn() }}>
        <ProductsPage />
      </CartContext.Provider>
    </MemoryRouter>
  );
};

describe('ProductsPage', () => {
  beforeEach(() => {
    mockAddToCart.mockReset();
    mockReviewModal.mockReset();
    vi.stubGlobal('fetch', vi.fn((url: string) => Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockProducts[url as keyof typeof mockProducts])
    })));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders loading state first and then loads products', async () => {
    renderWithCartContext();

    expect(screen.getByText(/loading products/i)).toBeInTheDocument();
    expect(await screen.findByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Grapes')).toBeInTheDocument();
    expect(screen.getByText('$2.50')).toBeInTheDocument();
  });

  it('adds a product to the cart and submits a review', async () => {
    renderWithCartContext();

    const addButtons = await screen.findAllByRole('button', { name: /add to cart/i });
    fireEvent.click(addButtons[0]);

    expect(mockAddToCart).toHaveBeenCalledWith(expect.objectContaining({ name: 'Apple' }));

    fireEvent.click(screen.getByAltText('Apple'));
    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    await waitFor(() => {
      expect(mockReviewModal).toHaveBeenCalled();
    });
  });

  it('renders the empty state when product loading fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('Failed to load'))));

    renderWithCartContext();

    await waitFor(() => {
      expect(screen.getByText(/our products/i)).toBeInTheDocument();
    });
  });
});
