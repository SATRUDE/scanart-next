import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Cart } from '@/components/Cart';
import { CartProvider } from '@/contexts/CartContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

function CartWithToggle() {
  const { toggleCart, addToCart } = useCart();

  const addSampleItem = () => {
    addToCart({
      id: '1', name: 'Eltsjoen', slug: 'eltsjoen',
      prices: { A3: { GBP: 42, NOK: 577, USD: 54, DKK: 367, SEK: 577, EUR: 49 } },
      image: '/images/products/eltsjoen.png', secondaryImage: '',
      description: '', category: 'Abstract', brand: 'Simen Wahlqvist',
      artist: 'Simen Wahlqvist', artistId: '', inStock: true, published: true, featured: false,
      sizes: { A3: true },
    }, 1, 'A3');
  };

  return (
    <div className="p-8 space-x-4">
      <Button onClick={addSampleItem}>Add Item to Cart</Button>
      <Button variant="outline" onClick={toggleCart}>Open Cart</Button>
      <Cart />
    </div>
  );
}

const meta: Meta = {
  title: 'Components/Cart',
  decorators: [
    (Story) => (
      <LanguageProvider>
        <CartProvider>
          <Story />
        </CartProvider>
      </LanguageProvider>
    ),
  ],
  parameters: {
    nextjs: { appDirectory: true },
  },
};

export default meta;

export const Default: StoryObj = {
  render: () => <CartWithToggle />,
};

export const DeliveryOnOpen: StoryObj = {
  render: () => <CartWithToggle />,
  beforeEach: () => {
    const saved = localStorage.getItem('scanart-cart');
    localStorage.removeItem('scanart-cart');
    return () => {
      if (saved === null) localStorage.removeItem('scanart-cart');
      else localStorage.setItem('scanart-cart', saved);
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const original = window.fetch;
    const quotes: string[] = [];
    window.fetch = async (url, init) => {
      if (url !== '/api/order-quote') return original(url, init);
      quotes.push(String(init?.body));
      return Response.json({ shipping: 5.99 });
    };
    try {
      await userEvent.click(canvas.getByText('Add Item to Cart'));
      await new Promise(resolve => setTimeout(resolve, 250));
      await expect(quotes).toHaveLength(0);
      await userEvent.click(canvas.getByText('Open Cart'));
      await expect(await page.findByText('Calculated at checkout')).toBeVisible();
      await expect(await page.findByText(/Estimated delivery to/)).toBeVisible();
      await expect(quotes).toHaveLength(1);
      await expect(JSON.parse(quotes[0]).items).toMatchObject([{ slug: 'eltsjoen', quantity: 1, size: 'A3' }]);
      await userEvent.click(page.getByText('Close'));
    } finally {
      window.fetch = original;
    }
  },
};
