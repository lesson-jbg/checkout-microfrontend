import { useState } from 'react';
import {
  Card,
  Stack,
  Typography,
  TextField,
  Grid,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  CircularProgress,
  Alert,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { paymentMethods } from '../data/mockData';

/**
 * Payment is fully mocked: no real card processor is called. Selecting
 * "card" just validates that the fields look plausible, then simulates
 * a short processing delay before treating the order as authorized.
 * Swap `fakeAuthorize` for a real gateway call (Stripe, etc.) later
 * without touching the rest of the step's UI or flow.
 */
function fakeAuthorize() {
  return new Promise((resolve) => setTimeout(resolve, 1200));
}

export default function PaymentStep({ onBack, onPlaceOrder }) {
  const [method, setMethod] = useState('card');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleCardField = (field) => (e) =>
    setCard((c) => ({ ...c, [field]: e.target.value }));

  const validateCard = () => {
    if (method !== 'card') return true;
    const digits = card.number.replace(/\s/g, '');
    if (digits.length < 12 || !/^\d+$/.test(digits)) {
      return 'Enter a valid card number.';
    }
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
      return 'Expiry should be in MM/YY format.';
    }
    if (!/^\d{3,4}$/.test(card.cvc)) {
      return 'Enter a valid CVC.';
    }
    if (!card.name.trim()) {
      return 'Enter the name on the card.';
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    setError('');
    const result = validateCard();
    if (result !== true) {
      setError(result);
      return;
    }
    setProcessing(true);
    await fakeAuthorize();
    setProcessing(false);
    onPlaceOrder({ method });
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h6">Payment</Typography>

      <Card sx={{ p: 3 }}>
        <RadioGroup
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {paymentMethods.map((m) => (
            <FormControlLabel
              key={m.id}
              value={m.id}
              control={<Radio />}
              label={m.label}
            />
          ))}
        </RadioGroup>

        {method === 'card' && (
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Card number"
                placeholder="4242 4242 4242 4242"
                value={card.number}
                onChange={handleCardField('number')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name on card"
                value={card.name}
                onChange={handleCardField('name')}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Expiry (MM/YY)"
                placeholder="12/28"
                value={card.expiry}
                onChange={handleCardField('expiry')}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="CVC"
                placeholder="123"
                value={card.cvc}
                onChange={handleCardField('cvc')}
              />
            </Grid>
          </Grid>
        )}

        {method === 'paypal' && (
          <Alert severity="info" sx={{ mt: 2 }}>
            You'll be redirected to PayPal to complete payment. (Simulated —
            no real redirect happens in this demo.)
          </Alert>
        )}

        {method === 'cod' && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Pay in cash when your order arrives.
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mt: 2, color: 'text.secondary' }}
        >
          <LockOutlinedIcon fontSize="small" />
          <Typography variant="body2">
            Payment details are mocked for this demo — nothing is charged.
          </Typography>
        </Stack>
      </Card>

      <Stack direction="row" justifyContent="space-between">
        <Button onClick={onBack} disabled={processing}>
          Back to shipping
        </Button>
        <Button
          variant="contained"
          size="large"
          onClick={handlePlaceOrder}
          disabled={processing}
          startIcon={
            processing ? <CircularProgress size={18} color="inherit" /> : null
          }
        >
          {processing ? 'Processing…' : 'Place order'}
        </Button>
      </Stack>
    </Stack>
  );
}
