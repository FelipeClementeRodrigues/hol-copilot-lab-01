import { render, screen, fireEvent } from '@testing-library/react';
import { useContext } from 'react';
import { describe, it, expect } from 'vitest';
import { CartProvider, CartContext } from './CartContext';
import type { Product } from '../types';

const TestConsumer = () => {
  const cartContext = useContext(CartContext);

  if (!cartContext) {
    return <div>No context</div>;
  }

  return (
    <div>
      <span data-testid="count">{cartContext.cartItems.length}</span>
      <button onClick={() => cartContext.addToCart(sampleProduct)}>Add</button>
      <button onClick={() => cartContext.clearCart()}>Clear</button>
    </div>
  );
};

const sampleProduct: Product = {
  id: '1',
  name: 'Apple',
  price: 2.5,
  description: 'Fresh apple',
  image: 'apple.jpg',
  reviews: [],
  inStock: true
};

describe('CartContext', () => {
  it('adds a product to the cart and increments quantity when the same product is added again', () => {
    render(
      <CartProvider>
        <TestConsumer />
      </CartProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    expect(screen.getByTestId('count').textContent).toBe('1');
  });

  it('clears all items from the cart', () => {
    render(
      <CartProvider>
        <TestConsumer />
      </CartProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    fireEvent.click(screen.getByRole('button', { name: /clear/i }));

    expect(screen.getByTestId('count').textContent).toBe('0');
  });
});
