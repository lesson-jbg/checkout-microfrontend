# 🌿 Leafora — Cart & Checkout Microfrontend

> **Component-Based Software Engineering Course Project**

Leafora is a plant and gardening e-commerce application developed using a **microfrontend architecture**. The application is divided into three independently developed and deployed frontend components, with each team member responsible for one business domain.

This repository contains the **Cart & Checkout microfrontend**, responsible for managing the shopping cart, shipping information, payment selection, and order confirmation flow.

## 🔗 Live Demo

**Cart & Checkout:**  
https://checkout-microfrontend.vercel.app/

---

## 📋 Project Overview

Leafora is structured around three independent microfrontends:

| Microfrontend | Responsibility |
|---|---|
| 🌱 **Catalog & Discovery** | Product browsing, search, and discovery |
| 🛒 **Cart & Checkout** | Cart management, shipping, payment, and order confirmation |
| 👤 **Account & Orders** | User account and order management |

Each microfrontend is:

- Developed in a separate repository
- Independently deployable
- Owned by a different team member
- Integrated into a shared **Leafora Shell** application

### My Responsibility

I developed the **Cart & Checkout** microfrontend.

It includes:

- Shopping cart and line-item management
- Quantity controls
- Subtotal calculation
- Shipping address collection
- Shipping method selection
- Mock payment selection and validation
- Order confirmation
- Order number generation
- Navigation communication with the shell

---

# 🏗️ Architecture

Leafora follows a **microfrontend architecture** where each business domain can be developed, deployed, and maintained independently.

```text
                    ┌──────────────────────────┐
                    │      Leafora Shell        │
                    │   Shared Host Application │
                    └────────────┬─────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
              ▼                  ▼                  ▼
      ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
      │   Catalog    │   │ Cart &       │   │   Account &   │
      │ & Discovery  │   │ Checkout     │   │    Orders     │
      └──────────────┘   └──────────────┘   └──────────────┘
```

The group's current shell integration uses **iframe composition**.

The shell loads each independently deployed microfrontend inside an `<iframe>` and communicates with the embedded application using the browser's `postMessage` API.

---

# 🔌 Shell Integration

The current integration mechanism is:

**iframe + `window.postMessage()`**

The shell loads the deployed Cart & Checkout application inside an iframe and listens for messages.
This approach allows the independently deployed microfrontends to communicate with the shared shell without requiring them to share the same JavaScript runtime.

---



# 🛒 Cart & Checkout Flow

The checkout experience is implemented as a four-step flow using the **Material UI Stepper**.

```text
┌──────────┐
│   Cart   │
└────┬─────┘
     │
     ▼
┌──────────────────┐
│ Shipping Address │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│     Payment      │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│     Confirm      │
└──────────────────┘
```

### 1. Cart

Users can:

- View cart items
- Increase or decrease quantities
- Remove items
- View item prices
- View the subtotal

### 2. Shipping Address

Users provide:

- Full name
- Address
- City
- Postal code
- Contact information

They can also select a shipping method.

### 3. Payment

The payment step supports multiple mocked payment methods:

- 💳 Card
- 🅿️ PayPal
- 💵 Cash on Delivery

The implementation includes:

- Fake validation
- Simulated processing delay
- Payment-method selection

**No real payment is processed.**

### 4. Order Confirmation

After checkout, the user receives:

- Order confirmation
- Order summary
- Generated order number
- Purchased items
- Shipping information

---

# 🎨 Design System

The Cart & Checkout microfrontend follows the team's shared design system defined in:

```text
Shared_Design_System.docx
```

The design system provides the visual foundation for all Leafora microfrontends.

### Design Tokens

The implementation follows the shared:

- Deep green / cream / terracotta color palette
- Inter typography
- Rounded cards
- Pill-shaped buttons and chips
- Shared spacing
- Shared typography scale
- Shared corner radii

The MUI theme is centralized in:

```text
theme.js
```

This theme converts the shared design tokens into Material UI theme values.

### Design Principle

The component avoids scattering styling decisions throughout the application.

Instead, the shared design tokens are represented through the MUI theme so that the component remains visually consistent with the other Leafora microfrontends.

> **Design-system compliance:** Colors, corner radii, typography, and component shapes are derived from the shared design system rather than being independently chosen for this microfrontend.

---

# 📁 Project Structure

```text
.
├── components/
│   ├── Cart.jsx
│   ├── ShippingAddressStep.jsx
│   ├── PaymentStep.jsx
│   ├── OrderConfirmation.jsx
│   └── CheckoutFlow.jsx
│
├── theme.js
├── webcomponent.jsx
├── package.json
├── vite.config.js
├── Shared_Design_System.md
└── README.md
```

### Component Responsibilities

#### `theme.js`

Defines the Material UI theme based on the shared Leafora design tokens.

#### `components/Cart.jsx`

Responsible for:

- Cart line items
- Quantity controls
- Item removal
- Subtotal calculation

#### `components/ShippingAddressStep.jsx`

Handles:

- Shipping address form
- Shipping information
- Shipping method selection

#### `components/PaymentStep.jsx`

Provides the mocked payment interface.

Supports:

- Card
- PayPal
- Cash on Delivery
- Fake validation
- Simulated payment processing

#### `components/OrderConfirmation.jsx`

Displays the completed order, including:

- Order summary
- Order number
- Purchased products

#### `components/CheckoutFlow.jsx`

Controls the overall checkout experience using the Material UI `Stepper`.

It owns the state for the four-step checkout flow and coordinates the individual steps.

#### `webcomponent.jsx`

Provides the Web Component wrapper using:

```text
react-to-webcomponent
```

This allows the React application to be packaged as a custom element when using the Web Components integration approach.

---

# 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI development |
| **Vite** | Development server and build tooling |
| **Material UI (MUI)** | UI components and styling |
| **JavaScript / JSX** | Application development |
| **react-to-webcomponent** | Web Component wrapper |
| **Vercel** | Deployment |
| **iframe + postMessage** | Shell integration |

---

# 🚀 Getting Started

## Prerequisites

Make sure you have installed:

- Node.js
- npm

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Run Locally

Start the Vite development server:

```bash
npm run dev
```

The application will be available at the local development URL shown by Vite.

## Build

To build both the demo application and the embeddable component bundle:

```bash
npm run build:all
```

The resulting files are generated into a single:

```text
dist/
```

directory.

This build configuration supports deploying the application as the independently hosted Cart & Checkout microfrontend.

---

# ☁️ Deployment

The Cart & Checkout microfrontend is deployed independently using **Vercel**.

### Production URL

https://checkout-microfrontend.vercel.app/

Because the component is independently deployed, changes to Cart & Checkout can be released without requiring the other microfrontends to be rebuilt or redeployed.

This demonstrates one of the key benefits of the microfrontend architecture:

> **Independent development and deployment of business domains.**

---

# 🧪 Current Mocked Functionality

This project is currently a frontend course project, so several backend-dependent features are intentionally mocked.

### Payment

Payment processing is simulated.

- No real payment gateway
- No real transaction
- No actual money is charged
- Validation is client-side
- A simulated delay represents payment processing

### Order ID

Order numbers are generated on the client side.

They are:

- Randomly generated
- Not issued by a backend
- Not persisted in a database

### Cart Data

The cart currently uses a small hardcoded plant catalog as its initial data source.

It will eventually be connected to the real Catalog & Discovery microfrontend.

---



# 👩‍💻 Role & Contribution

**Cart & Checkout Microfrontend**

My contribution focused on designing and implementing the complete checkout experience, including:

- Cart interface
- Cart quantity management
- Subtotal calculation
- Shipping address form
- Shipping method selection
- Mock payment flow
- Payment validation
- Simulated payment processing
- Order confirmation
- Client-side order number generation
- MUI theme implementation
- Shared design-system compliance
- Microfrontend packaging
- Independent Vercel deployment
- Shell navigation messaging
- Identifying and documenting the `CustomEvent` → `postMessage` integration gap

---

# 📌 Project Status

| Area | Status |
|---|---|
| Cart UI | ✅ Complete |
| Quantity controls | ✅ Complete |
| Subtotal calculation | ✅ Complete |
| Shipping form | ✅ Complete |
| Shipping method | ✅ Complete |
| Mock payment | ✅ Complete |
| Order confirmation | ✅ Complete |
| Shared design system | ✅ Implemented |
| Independent deployment | ✅ Complete |
| Shell navigation messaging | ✅ Implemented |
| `add-to-cart` shell event | ⚠️ Needs `postMessage` |
| `order-placed` shell event | ⚠️ Needs `postMessage` |
| Real catalog integration | 🔄 Future work |
| Backend integration | 🔄 Future work |
| Real payment gateway | 🔄 Future work |

---

## 🌿 Leafora

**Leafora** — making plant shopping simple, modular, and scalable.

**Cart & Checkout Microfrontend**  
Component-Based Software Engineering Course Project
