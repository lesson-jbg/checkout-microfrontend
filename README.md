# Leafora — Cart & Checkout

**Role:** Cart & Checkout · **Live URL:** https://checkout-microfrontend.vercel.app/
**Stack:** React + MUI (Material UI), styled from the group's `Shared_Design_System.md`

One of three independently-deployed microfrontends for **Leafora**, a
plants & gardening store. This component owns the cart, shipping/address
step, mocked payment, and order confirmation — the rest of the app
(Catalog & Discovery, Account & Orders) is owned and deployed separately
by teammates.

## Use it

```html
<script type="module" src="https://checkout-microfrontend.vercel.app/leafora-checkout.js"></script>
<leafora-checkout></leafora-checkout>
```

That's the whole integration surface as far as mounting goes. Everything
else — getting cart items in, getting the finished order out — happens
through the events below, not through more markup.

## Exposed events

This component doesn't share a JS runtime with Catalog & Discovery or
Account & Orders — each is deployed and mounted independently — so it
talks to the rest of the app through `window` CustomEvents instead of
props. Names and payloads are exported from `src/components/CheckoutFlow.jsx`
as `EVENTS`, so nothing here should be retyped by hand elsewhere.

| Event | Direction | Payload (`event.detail`) | Purpose |
|---|---|---|---|
| `leafora:add-to-cart` | **Listens** | `{ id, name, variant, price, qty?, image }` | Dispatched by Catalog & Discovery (or relayed by the shell) whenever a shopper adds an item. Merged into the cart; quantity bumps if `id` already exists. |
| `leafora:order-placed` | **Emits** | `{ orderId, items, address, subtotal, placedAt }` | Fired once payment is "authorized." Account & Orders should listen for this to append the order to that shopper's history. |

There's also a one-time `initialItems` prop/attribute for pre-seeding the
cart at load — separate from the ongoing event hand-off above, and only
useful if the shell has the full cart available before mount.

⚠️ **These event names only work if the whole group agrees to them.**
They're this component's proposal, not a settled contract — confirm with
whoever builds Catalog & Discovery and Account & Orders before assuming
integration will work on demo day.

## Testing the integration yourself

Two ways to check the event contract without waiting on teammates' components:

- **`npm run dev`** → the standalone app includes a dev-only test panel
  (`TestHarness.jsx`) that simulates Catalog dispatching `add-to-cart`
  and Account & Orders logging `order-placed`.
- **`test-webcomponent.html`** → a plain-HTML page (no React) that loads
  the actual built bundle (`dist-webcomponent/leafora-checkout.js`) and
  fires the same events at it. This is the closer proxy for the real
  integration — build with `npm run build:webcomponent` first, then
  serve the folder (`npx serve .` — plain `file://` won't work for ES
  modules) and open the page.

## Project structure

```
src/
  theme.js                    MUI theme built from the shared design tokens
  data/mockData.js            Placeholder cart/shipping/payment data
  components/
    Cart.jsx                  Step 1 — line items, qty controls, subtotal
    ShippingAddressStep.jsx   Step 2 — address form + shipping method
    PaymentStep.jsx           Step 3 — mocked card/PayPal/COD payment
    OrderConfirmation.jsx     Step 4 — order summary + order number
    CheckoutFlow.jsx          Stepper owning the 4-step state machine + EVENTS contract
  App.jsx / main.jsx          Standalone dev app (demo + test harness)
  TestHarness.jsx             Dev-only: simulates the other two components
  webcomponent.jsx            Wraps CheckoutFlow as <leafora-checkout>
test-webcomponent.html        Plain-HTML integration test for the built bundle
```

`CheckoutFlow` is the actual component boundary — the one thing a host
app needs to mount. Everything under `components/` is a private
implementation detail it composes internally; no step reaches into
another step's state directly, so any one of them (e.g. Payment) could
be swapped out without touching the others.

## Running it locally

```bash
npm install
npm run dev                    # standalone app at http://localhost:5173
npm run build                  # standalone app → dist/
npm run build:webcomponent     # web component bundle → dist-webcomponent/leafora-checkout.js
```

## How the four steps hand off

- **Cart → Shipping**: `onContinue` fires once the cart isn't empty.
- **Shipping → Payment**: address form validates required fields before advancing.
- **Payment → Confirmation**: `PaymentStep` calls a mocked `fakeAuthorize()`
  (a timeout standing in for a real gateway), then `onPlaceOrder` builds
  the order object, advances to step 4, and dispatches `leafora:order-placed`.
- **Confirmation → Cart**: "Continue shopping" resets local state.

## Why a Web Component (not Module Federation / single-spa)

Cart & Checkout is self-contained — it owns its own state, has one clear
mount point, and doesn't need to share a live runtime with other
components — so a Custom Element (`react-to-webcomponent`) is the
lowest-friction way to hand it to any shell, regardless of what
framework the shell or the other two components use. Module Federation
would earn its complexity if components needed to share dependencies or
state live; single-spa if the whole app were composed as routed
micro-frontends. Neither applies here.

## Design system compliance

Every visual choice traces back to `Shared_Design_System.md`: buttons
and chips are pill-shaped, cards use 20px rounded corners with a soft
shadow and low-opacity border, text fields are outlined with 12px
(rounded-lg) corners, colors and type scale are lifted directly into
`theme.js`. If the shared design system changes, only `theme.js` needs
touching — no step component hardcodes a color or font.

## What's mocked vs. real

- **Payment** — fully mocked, no gateway, no real charge. `PaymentStep`
  validates input shape and simulates a short delay before "authorizing."
- **Cart data** — defaults to `mockData.js`; real data arrives via
  `initialItems` or the `leafora:add-to-cart` event.
- **Order IDs** — generated client-side (`Math.random`); a real backend
  would issue these.
