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
  FormControl,
} from '@mui/material';
import { shippingMethods } from '../data/mockData';

const REQUIRED_FIELDS = ['fullName', 'street', 'city', 'zip', 'country'];

export default function ShippingAddressStep({
  address,
  onChange,
  onBack,
  onContinue,
}) {
  const [touched, setTouched] = useState({});

  const errors = REQUIRED_FIELDS.reduce((acc, field) => {
    if (!address[field]?.trim()) acc[field] = 'Required';
    return acc;
  }, {});

  const handleField = (field) => (e) =>
    onChange({ ...address, [field]: e.target.value });

  const handleBlur = (field) => () =>
    setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = () => {
    setTouched(
      REQUIRED_FIELDS.reduce((acc, f) => ({ ...acc, [f]: true }), {})
    );
    if (Object.keys(errors).length === 0) onContinue();
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h6">Shipping address</Typography>

      <Card sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Full name"
              value={address.fullName || ''}
              onChange={handleField('fullName')}
              onBlur={handleBlur('fullName')}
              error={touched.fullName && !!errors.fullName}
              helperText={touched.fullName && errors.fullName}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Street address"
              value={address.street || ''}
              onChange={handleField('street')}
              onBlur={handleBlur('street')}
              error={touched.street && !!errors.street}
              helperText={touched.street && errors.street}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="City"
              value={address.city || ''}
              onChange={handleField('city')}
              onBlur={handleBlur('city')}
              error={touched.city && !!errors.city}
              helperText={touched.city && errors.city}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <TextField
              fullWidth
              label="ZIP / postal code"
              value={address.zip || ''}
              onChange={handleField('zip')}
              onBlur={handleBlur('zip')}
              error={touched.zip && !!errors.zip}
              helperText={touched.zip && errors.zip}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <TextField
              fullWidth
              label="Country"
              value={address.country || ''}
              onChange={handleField('country')}
              onBlur={handleBlur('country')}
              error={touched.country && !!errors.country}
              helperText={touched.country && errors.country}
            />
          </Grid>
        </Grid>
      </Card>

      <Card sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
          Shipping method
        </Typography>
        <FormControl fullWidth>
          <RadioGroup
            value={address.shippingMethod || 'standard'}
            onChange={handleField('shippingMethod')}
          >
            {shippingMethods.map((m) => (
              <FormControlLabel
                key={m.id}
                value={m.id}
                control={<Radio />}
                label={
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    sx={{ width: '100%', minWidth: 260 }}
                  >
                    <span>{m.label}</span>
                    <span>{m.price === 0 ? 'Free' : `$${m.price.toFixed(2)}`}</span>
                  </Stack>
                }
                sx={{ width: '100%', ml: 0, mr: 0 }}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Card>

      <Stack direction="row" justifyContent="space-between">
        <Button onClick={onBack}>Back to cart</Button>
        <Button variant="contained" size="large" onClick={handleSubmit}>
          Continue to payment
        </Button>
      </Stack>
    </Stack>
  );
}
