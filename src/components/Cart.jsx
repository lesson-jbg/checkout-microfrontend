import {
  Box,
  Card,
  Stack,
  Typography,
  IconButton,
  Divider,
  Button,
  Avatar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

function currency(n) {
  return `$${n.toFixed(2)}`;
}

export default function Cart({ items, onUpdateQty, onRemove, onContinue }) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const isEmpty = items.length === 0;

  return (
    <Stack spacing={3}>
      <Typography variant="h6">Your cart</Typography>

      {isEmpty ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">
            Your cart is empty. Head back to the catalog to find something
            green.
          </Typography>
        </Card>
      ) : (
        <Stack spacing={2}>
          {items.map((item) => (
            <Card key={item.id} sx={{ p: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={item.image}
                  alt={item.name}
                  variant="rounded"
                  sx={{ width: 64, height: 64, borderRadius: '18px' }}
                />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="subtitle1" noWrap>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.variant}
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{
                    border: '1px solid rgba(25,49,44,0.12)',
                    borderRadius: 999,
                    px: 0.5,
                  }}
                >
                  <IconButton
                    size="small"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() =>
                      onUpdateQty(item.id, Math.max(1, item.qty - 1))
                    }
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 20, textAlign: 'center' }}>
                    {item.qty}
                  </Typography>
                  <IconButton
                    size="small"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>

                <Typography sx={{ width: 72, textAlign: 'right' }}>
                  {currency(item.price * item.qty)}
                </Typography>

                <IconButton
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => onRemove(item.id)}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Card>
          ))}
        </Stack>
      )}

      <Card sx={{ p: 3 }}>
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography color="text.secondary">Subtotal</Typography>
            <Typography fontWeight={600}>{currency(subtotal)}</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Shipping and taxes calculated at the next step.
          </Typography>
          <Divider />
          <Button
            variant="contained"
            size="large"
            disabled={isEmpty}
            onClick={onContinue}
            sx={{ alignSelf: { xs: 'stretch', sm: 'flex-end' } }}
          >
            Proceed to shipping
          </Button>
        </Stack>
      </Card>
    </Stack>
  );
}
