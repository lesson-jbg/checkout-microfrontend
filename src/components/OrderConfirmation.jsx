import { Card, Stack, Typography, Button, Divider, Box } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { shippingMethods } from '../data/mockData';

function currency(n) {
  return `$${n.toFixed(2)}`;
}

export default function OrderConfirmation({ order, onContinueShopping }) {
  const { items, address, orderId, subtotal } = order;
  const shipping =
    shippingMethods.find((m) => m.id === address.shippingMethod) ||
    shippingMethods[0];
  const total = subtotal + shipping.price;

  return (
    <Stack spacing={3} alignItems="center" textAlign="center">
      <CheckCircleOutlineIcon sx={{ fontSize: 56, color: 'success.main' }} />
      <Box>
        <Typography variant="h5">Order confirmed</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Order #{orderId} — a confirmation has been sent for {address.fullName}.
        </Typography>
      </Box>

      <Card sx={{ p: 3, width: '100%', maxWidth: 480, textAlign: 'left' }}>
        <Stack spacing={1.5}>
          {items.map((item) => (
            <Stack
              key={item.id}
              direction="row"
              justifyContent="space-between"
            >
              <Typography variant="body2">
                {item.name} × {item.qty}
              </Typography>
              <Typography variant="body2">
                {currency(item.price * item.qty)}
              </Typography>
            </Stack>
          ))}
          <Divider />
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              Shipping ({shipping.label})
            </Typography>
            <Typography variant="body2">
              {shipping.price === 0 ? 'Free' : currency(shipping.price)}
            </Typography>
          </Stack>
          <Divider />
          <Stack direction="row" justifyContent="space-between">
            <Typography fontWeight={700}>Total</Typography>
            <Typography fontWeight={700}>{currency(total)}</Typography>
          </Stack>
          <Divider />
          <Typography variant="body2" color="text.secondary">
            Shipping to: {address.street}, {address.city}, {address.zip},{' '}
            {address.country}
          </Typography>
        </Stack>
      </Card>

      <Button variant="contained" size="large" onClick={onContinueShopping}>
        Continue shopping
      </Button>
    </Stack>
  );
}
