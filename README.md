# Leafora — Cart & Checkout

A React + MUI microfrontend that handles cart, shipping, payment, and order confirmation for **Leafora**, a plants & gardening e-commerce store. It's one of three independently deployed components (alongside Catalog & Discovery and Account & Orders) that come together in a shared shell app.

**Live demo:** [https://checkout-microfrontend.vercel.app/](https://checkout-microfrontend.vercel.app/)

## What it does

- **Cart** — view items, adjust quantities, see subtotal
- **Shipping** — enter address and pick a shipping method
- **Payment** — mocked checkout (no real charges)
- **Confirmation** — order summary with an order number

## Tech stack

- React + [MUI](https://mui.com) for the UI, styled to match the shared Leafora design system
- Packaged as a [Web Component](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) (`<leafora-checkout>`), so it can be dropped into any shell app regardless of framework

## Using it

```html
<script type="module" src="https://checkout-microfrontend.vercel.app/leafora-checkout.js"></script>
<leafora-checkout></leafora-checkout>
```

## How it communicates

Since this runs independently from the other components, it uses browser events instead of shared code:

| Event | Direction | What it's for |
|---|---|---|
| `leafora:add-to-cart` | listens | Add an item to the cart |
| `leafora:order-placed` | emits | Fired when an order is completed |

## Running locally

```bash
npm install
npm run dev
```
