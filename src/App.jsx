import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import CheckoutFlow from './components/CheckoutFlow';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CheckoutFlow />
    </ThemeProvider>
  );
}
