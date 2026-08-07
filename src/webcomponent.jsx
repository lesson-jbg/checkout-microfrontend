import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from 'react-to-webcomponent';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import CheckoutFlow from './components/CheckoutFlow';

/**
 * Integration seam for the course's component-based architecture.
 *
 * Why a Web Component over Module Federation or single-spa here:
 * this component is self-contained (owns its own state, has one clear
 * "mount point" job, and doesn't need to share a live JS runtime with
 * teammates' components), so a Custom Element is the lowest-friction way
 * to hand it to any shell app — plain HTML, another React app, Vue, or
 * whatever the Catalog & Discovery team ends up using — without agreeing
 * on a bundler or a shared React version. Module Federation would be the
 * better call if this needed to share dependencies/runtime state live
 * with other components; single-spa if the whole app were being composed
 * as a set of routed micro-frontends.
 *
 * Wrapped element bundles its own React + MUI, so it's fully isolated
 * from whatever framework the host page uses.
 */
function CheckoutFlowElement({ initialItems }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CheckoutFlow initialItems={initialItems} />
    </ThemeProvider>
  );
}

const LeaforaCheckoutElement = reactToWebComponent(
  CheckoutFlowElement,
  React,
  ReactDOM,
  { props: { initialItems: 'json' } }
);

customElements.define('leafora-checkout', LeaforaCheckoutElement);

export default LeaforaCheckoutElement;

/*
Usage from any other team's page, after running `npm run build:webcomponent`:

  <script type="module" src="./leafora-checkout.js"></script>
  <leafora-checkout></leafora-checkout>

  // or hand off cart items collected by the Catalog component:
  <script type="module">
    const el = document.querySelector('leafora-checkout');
    el.initialItems = JSON.stringify([
      { id: 'p1', name: 'Aloe Vera', variant: '4" pot', price: 12, qty: 1, image: '' },
    ]);
  </script>
*/
