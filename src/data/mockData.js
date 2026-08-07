// Stand-in for data that, in the real app, would arrive from the
// Catalog & Discovery component (via shared state, props, or an event
// bus) rather than being owned by Cart & Checkout.

export const initialCartItems = [
  {
    id: 'p1',
    name: 'Monstera Deliciosa',
    variant: '6" pot',
    price: 32.0,
    qty: 1,
    image:
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=200&q=60',
  },
  {
    id: 'p2',
    name: 'Terracotta Planter',
    variant: 'Medium, 8"',
    price: 18.5,
    qty: 2,
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&q=60',
  },
  {
    id: 'p3',
    name: 'Organic Potting Mix',
    variant: '10L bag',
    price: 9.75,
    qty: 1,
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&q=60',
  },
];

export const shippingMethods = [
  { id: 'standard', label: 'Standard (3–5 days)', price: 4.99 },
  { id: 'express', label: 'Express (1–2 days)', price: 12.99 },
  { id: 'pickup', label: 'Store pickup', price: 0 },
];

export const paymentMethods = [
  { id: 'card', label: 'Credit / debit card' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'cod', label: 'Cash on delivery' },
];
