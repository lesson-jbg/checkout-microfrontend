import { useState, useEffect } from 'react';
import { Card, Stack, Typography, Button, Divider, Chip } from '@mui/material';
import { EVENTS } from './components/CheckoutFlow';

// Sample items a "Catalog & Discovery" component might send over.
const SAMPLE_ITEMS = [
  {
    id: 'p4',
    name: 'Aloe Vera',
    variant: '4" pot',
    price: 14.0,
    image:
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200&q=60',
  },
  {
    id: 'p1', // same id as an item already in the cart — should merge qty
    name: 'Monstera Deliciosa',
    variant: '6" pot',
    price: 32.0,
    image:
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=200&q=60',
  },
  {
    id: 'p5',
    name: 'Watering Can',
    variant: '1.5L, brass',
    price: 21.0,
    image:
      'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=200&q=60',
  },
];

/**
 * DEV-ONLY test harness. Not part of the shippable component — it stands
 * in for the other two microfrontends so you can verify the event
 * contract works before your teammates' real components exist.
 *
 * - "Simulate Catalog" buttons dispatch leafora:add-to-cart, exactly like
 *   the real Catalog & Discovery component should.
 * - The log below listens for leafora:order-placed, exactly like the
 *   real Account & Orders component should.
 */
export default function TestHarness() {
  const [log, setLog] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      setLog((prev) => [
        { at: new Date().toLocaleTimeString(), order: e.detail },
        ...prev,
      ]);
    };
    window.addEventListener(EVENTS.ORDER_PLACED, handler);
    return () => window.removeEventListener(EVENTS.ORDER_PLACED, handler);
  }, []);

  const simulateAddToCart = (item) => {
    window.dispatchEvent(
      new CustomEvent(EVENTS.ADD_TO_CART, { detail: { qty: 1, ...item } })
    );
  };

  return (
    <Card sx={{ p: 3, maxWidth: 480, mx: 'auto', mt: 4 }}>
      <Typography variant="overline" color="text.secondary">
        Test harness (simulates the other 2 components — remove before shipping)
      </Typography>

      <Typography variant="subtitle1" sx={{ mt: 1.5, mb: 1 }}>
        Simulate Catalog & Discovery
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {SAMPLE_ITEMS.map((item) => (
          <Button
            key={item.id}
            size="small"
            variant="outlined"
            onClick={() => simulateAddToCart(item)}
          >
            Add "{item.name}"
          </Button>
        ))}
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Click one, then scroll up — it should appear in the cart (or bump
        the quantity if it's already there) without reloading anything.
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Simulate Account & Orders — order log
      </Typography>
      {log.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No orders received yet. Complete checkout above and one will show
          up here automatically.
        </Typography>
      ) : (
        <Stack spacing={1.5}>
          {log.map((entry, i) => (
            <Card key={i} variant="outlined" sx={{ p: 1.5 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="body2" fontWeight={600}>
                  Order #{entry.order.orderId}
                </Typography>
                <Chip label={entry.at} size="small" />
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {entry.order.items.length} item(s) · $
                {entry.order.subtotal.toFixed(2)} subtotal
              </Typography>
            </Card>
          ))}
        </Stack>
      )}
    </Card>
  );
}
