# Leafora — Cart & Checkout Component

Cart, shipping/address, mocked payment, and order confirmation for the
Leafora plants & gardening store, built in React + MUI and styled from
`Shared_Design_System.md` so it matches whatever the rest of the team
(e.g. Catalog & Discovery) ships.

## Structure

```
src/
  theme.js                    MUI theme built from the shared design tokens
  data/mockData.js            Placeholder cart/shipping/payment data
  components/
    Cart.jsx                  Step 1 — line items, qty controls, subtotal
    ShippingAddressStep.jsx   Step 2 — address form + shipping method
    PaymentStep.jsx           Step 3 — mocked card/PayPal/COD payment
    OrderConfirmation.jsx     Step 4 — order summary + order number
    CheckoutFlow.jsx          Stepper that owns the 4-step state machine
  App.jsx / main.jsx           Standalone dev app (for building/demoing)
  webcomponent.jsx             Wraps CheckoutFlow as <leafora-checkout>
```

`CheckoutFlow` is the actual component boundary — it's the one thing a
host app needs to mount. Everything under `components/` is a private
implementation detail it composes internally.

## Running it locally

```bash
npm install
npm run dev        # standalone app at http://localhost:5173
```

## Wiring the four steps together

`CheckoutFlow.jsx` holds the state (`items`, `address`, `order`,
`activeStep`) and passes each step only the props and callbacks it needs
— no step reaches into another step's state directly. That's the seam
you'd cut along if a teammate wanted to swap in a different Payment
step, or if this needed to become four separate components later.

- **Cart → Shipping**: `onContinue` fires once the cart isn't empty.
- **Shipping → Payment**: address form validates required fields before
  advancing.
- **Payment → Confirmation**: `PaymentStep` calls `fakeAuthorize()` (a
  timeout standing in for a real gateway call), then `onPlaceOrder`
  builds the order object and moves to step 4.
- **Confirmation → Cart**: "Continue shopping" resets everything.

## What this component does

Cart, shipping/address, mocked payment, and order confirmation for a
plants & gardening store checkout flow — the "Cart & Checkout" role in
the group's 3-way microfrontend split (Catalog & Discovery / Cart &
Checkout / Account & Orders).

## Exposed events

This component doesn't share a JS runtime with Catalog & Discovery or
Account & Orders — each is deployed and mounted independently — so it
talks to the rest of the app through `window` CustomEvents instead of
props, importable from `src/components/CheckoutFlow.jsx` as `EVENTS`:

| Event | Direction | Detail payload | Purpose |
|---|---|---|---|
| `leafora:add-to-cart` | **Listens** | `{ id, name, variant, price, qty?, image }` | Catalog & Discovery (or the shell relaying it) dispatches this whenever a shopper adds an item; this component merges it into the cart, bumping quantity if the `id` already exists. |
| `leafora:order-placed` | **Emits** | `{ orderId, items, address, subtotal, placedAt }` | Fired once payment is "authorized." Account & Orders should listen for this on `window` to append the order to that shopper's order history. |

There's also the one-time `initialItems` prop/attribute (see below) for
a shell that wants to pre-seed the cart at load — that's separate from
the ongoing event-based hand-off above.

## Live deployment

Build the web-component bundle (`npm run build:webcomponent`) and host
`dist-webcomponent/leafora-checkout.js` as a static file (Vercel,
Netlify, or GitHub Pages all work — it's a single JS file, no server
needed). The shell then loads it with:

```html
<script type="module" src="https://<your-deployed-url>/leafora-checkout.js"></script>
<leafora-checkout></leafora-checkout>
```

This repo should be its own separate repo (not shared with your
teammates' Catalog & Discovery / Account & Orders code) — the group's
shell repo is what wires all three deployed URLs together.

## Integrating with other teams' components

This component ships two ways, matching the two integration styles from
the course resources:

1. **As a React module** — import `CheckoutFlow` directly if the host
   shell is also React and can share your MUI theme/dependencies.
2. **As a Web Component** (`npm run build:webcomponent`) — bundles
   `webcomponent.jsx` (via `react-to-webcomponent`) into a single
   `leafora-checkout.js` that defines `<leafora-checkout>`. Any shell —
   React, Vue, plain HTML — can drop it in with one `<script type="module">`
   tag, no shared build config or React version required. This is the
   right call here because Cart & Checkout is self-contained (owns its
   own state, one mount point, no need to share a live runtime with
   other components). If the app instead needed several components to
   share live state or a JS runtime, Module Federation would fit better;
   if the whole app were composed as routed micro-frontends, single-spa
   would be the natural choice — worth mentioning in your write-up as
   the alternatives you considered and why you didn't need them.

Pass real cart data in from the Catalog component via the `initialItems`
prop (React) or the `initialItems` attribute/property (web component),
instead of the bundled mock data in `data/mockData.js`.

## Design system compliance

Every visual choice traces back to `Shared_Design_System.md`:
buttons/chips are pill-shaped, cards use 20px rounded corners with a
soft shadow and low-opacity border, text fields are outlined with 12px
(rounded-lg) corners, colors and type scale are lifted directly into
`theme.js`. If the design system changes, this component only needs
`theme.js` touched — none of the step components hardcode a color or
font.

## What's mocked vs. real

- **Payment is fully mocked** — no gateway, no real charge. `PaymentStep`
  validates input shape and simulates a short delay before "authorizing."
- **Cart data** defaults to `mockData.js`; replace with real catalog
  data via `initialItems`.
- **Order IDs** are generated client-side (`Math.random`) — a real
  backend would issue these.
