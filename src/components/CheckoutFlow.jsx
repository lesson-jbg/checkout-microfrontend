import { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Container,
  Stepper,
  Step,
  StepLabel,
  Paper,
} from '@mui/material';
import Cart from './Cart';
import ShippingAddressStep from './ShippingAddressStep';
import PaymentStep from './PaymentStep';
import OrderConfirmation from './OrderConfirmation';
import { initialCartItems } from '../data/mockData';

const STEPS = ['Cart', 'Shipping', 'Payment', 'Confirmation'];

// Shared event-name contract with the rest of the microfrontend app.
// Any team member's component (or the shell) can participate in this
// without importing this component's code — that's the point of using
// events as the cross-component seam instead of direct prop-passing,
// since Catalog & Discovery and Account & Orders are deployed separately.
export const EVENTS = {
  ADD_TO_CART: 'leafora:add-to-cart', // heard — dispatched by Catalog (detail: cart item)
  ORDER_PLACED: 'leafora:order-placed', // emitted — for Account & Orders to log history (detail: order)
};

function generateOrderId() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

/**
 * CheckoutFlow is the public entrypoint for this component: it owns the
 * cart/shipping/payment/confirmation state machine so a parent app (or the
 * web-component wrapper in webcomponent.jsx) only needs to mount one thing.
 * `initialItems` lets a host app hand off the cart contents it collected
 * from the Catalog & Discovery component instead of using the mock data.
 *
 * Because Catalog & Discovery is a *separately deployed* component, it
 * can't hand this component live React props after mount — so ongoing
 * "add to cart" hand-offs go through a window CustomEvent instead
 * (see EVENTS.ADD_TO_CART). `initialItems` only covers the one-time
 * case (e.g. a shell pre-seeding the cart on load).
 */
export default function CheckoutFlow({ initialItems }) {
  const [activeStep, setActiveStep] = useState(0);
  const [items, setItems] = useState(initialItems ?? initialCartItems);
  const [address, setAddress] = useState({ shippingMethod: 'standard' });
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const handleAddToCart = (e) => {
      const newItem = e.detail;
      if (!newItem?.id) return;
      setItems((prev) => {
        const existing = prev.find((i) => i.id === newItem.id);
        if (existing) {
          return prev.map((i) =>
            i.id === newItem.id
              ? { ...i, qty: i.qty + (newItem.qty || 1) }
              : i
          );
        }
        return [...prev, { qty: 1, ...newItem }];
      });
    };
    window.addEventListener(EVENTS.ADD_TO_CART, handleAddToCart);
    return () => window.removeEventListener(EVENTS.ADD_TO_CART, handleAddToCart);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );

  const updateQty = (id, qty) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));

  const removeItem = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const placeOrder = () => {
    const newOrder = {
      orderId: generateOrderId(),
      items,
      address,
      subtotal,
      placedAt: new Date().toISOString(),
    };
    setOrder(newOrder);
    setActiveStep(3);
    // Cross-component hand-off: Account & Orders (a separate deployment)
    // can listen for this on `window` to add the order to history,
    // without this component knowing anything about how it's built.
    window.dispatchEvent(
      new CustomEvent(EVENTS.ORDER_PLACED, { detail: newOrder })
    );
  };

  const restart = () => {
    setItems(initialItems ?? initialCartItems);
    setAddress({ shippingMethod: 'standard' });
    setOrder(null);
    setActiveStep(0);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 4, md: 6 } }}>
      <Container maxWidth="sm">
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4 },
            borderRadius: 5,
            border: '1px solid rgba(25,49,44,0.08)',
            bgcolor: 'background.paper',
          }}
        >
          {activeStep === 0 && (
            <Cart
              items={items}
              onUpdateQty={updateQty}
              onRemove={removeItem}
              onContinue={() => setActiveStep(1)}
            />
          )}
          {activeStep === 1 && (
            <ShippingAddressStep
              address={address}
              onChange={setAddress}
              onBack={() => setActiveStep(0)}
              onContinue={() => setActiveStep(2)}
            />
          )}
          {activeStep === 2 && (
            <PaymentStep
              onBack={() => setActiveStep(1)}
              onPlaceOrder={placeOrder}
            />
          )}
          {activeStep === 3 && order && (
            <OrderConfirmation order={order} onContinueShopping={restart} />
          )}
        </Paper>
      </Container>
    </Box>
  );
}
