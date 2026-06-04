# Badshah Veg Biryani — Documentation & Implementation Guide

This project is a high-performance, responsive, 100% vegetarian restaurant web application built with Angular. It is designed to allow customers in Muradnagar to explore signature dishes, select and customize order items, add them to a reactive shopping cart, fill out checkout details, and place orders directly to the restaurant owner via WhatsApp.

---

## 1. Project Overview

*   **Business Name:** Badshah Veg Biryani
*   **Specialty:** 100% Pure Vegetarian Biryani & Soya Chaap (Railway Road, Muradnagar, UP)
*   **Live Production URL:** [https://biryani-website-three.vercel.app](https://biryani-website-three.vercel.app)
*   **Tech Stack:** 
    *   **Core:** Angular 19+ (Standalone Components, TypeScript, RxJS)
    *   **Styling:** Vanilla CSS, Bootstrap 5, Bootstrap Icons (Modern, glassmorphic dark-mode / vibrant layout)
    *   **End-to-End (E2E) Testing:** Cypress
    *   **Integration:** WhatsApp API for ordering, Google Maps for location tracking
    *   **Hosting & Deployment:** Vercel (CI/CD integrated with GitHub, with SPA routing redirection rules configured in `vercel.json`)

---

## 2. Directory Layout & Architecture

```text
biryani-website/
├── cypress/                       # Cypress End-to-End Testing Suite
│   ├── e2e/
│   │   ├── checkout.cy.ts         # Verifies the full ordering & checkout workflow
│   │   ├── home.cy.ts             # Asserts homepage sections & navigation
│   │   └── menu.cy.ts             # Tests menu adding & sticky cart reactive bar
│   └── tsconfig.json              # TypeScript compilation rules for Cypress tests
├── public/                        # Static global assets (favicon, etc.)
├── src/
│   ├── app/
│   │   ├── models/                # TypeScript Data Interfaces
│   │   │   ├── cart-item.model.ts # Cart item definition (menuItem, quantity)
│   │   │   ├── menu-item.model.ts # Dish schema (id, name, description, price, tags, etc.)
│   │   │   └── order.model.ts     # Order submission schema
│   │   ├── pages/                 # Route-specific Standalone Components (Lazy Loaded)
│   │   │   ├── about/             # Badshah Veg Biryani Story page
│   │   │   ├── cart/              # Reactive Cart manager & customer form
│   │   │   ├── contact/           # Google Maps integration & contact channels
│   │   │   ├── gallery/           # Visual display of food and environment
│   │   │   ├── home/              # Hero layout, feature cards, and scannable QR
│   │   │   ├── menu/              # Interactive menu list and items
│   │   │   ├── order-confirmation/# Successful order page with invoice & WhatsApp link
│   │   │   └── reviews/           # Customer testimonials list
│   │   ├── services/              # Global application services (Singleton Providers)
│   │   │   ├── cart.service.ts    # Manages shopping cart state via BehaviorSubject
│   │   │   ├── menu.service.ts    # Serves the restaurant catalog data
│   │   │   ├── order.service.ts   # Generates Order IDs and WhatsApp message formatting
│   │   │   ├── review.service.ts  # Customer reviews dataset
│   │   │   └── seo.service.ts     # Listens to routes & updates SEO tags dynamically
│   │   ├── shared/                # Layout components used across pages
│   │   │   ├── food-card/         # Card displaying item details, badges, and controls
│   │   │   ├── footer/            # Footer layout with quick links & info
│   │   │   ├── hero-banner/       # Interactive landing visual banner
│   │   │   └── navbar/            # Navigation bar with responsive cart indicators
│   │   ├── app.component.ts       # Root Component initiating global event listeners
│   │   └── app.routes.ts          # Central route registry defining paths, titles, and SEO metadata
│   ├── assets/
│   │   └── images/                # Highly optimized WebP assets for quick loads
│   ├── index.html                 # Main entry HTML containing general static metadata
│   ├── main.ts                    # Application bootstrapping setup
│   └── styles.css                 # Core CSS file mapping color variables & styles
├── angular.json                   # Angular Build System and Asset specifications
├── package.json                   # Dependency definitions and lifecycle scripts
└── tsconfig.json                  # Overall compilation config
```

---

## 3. End-to-End Working Flow & Features

### A. Navigation & Routing
All routes are **lazy-loaded** using standard Angular dynamic imports (`loadComponent`). Navigating routes updates page Titles and metadata dynamically (via [seo.service.ts](file:///d:/Biryani%20Website/src/app/services/seo.service.ts)).

### B. Reactive Cart System
*   Built entirely on RxJS inside [cart.service.ts](file:///d:/Biryani%20Website/src/app/services/cart.service.ts).
*   Utilizes a private `BehaviorSubject<CartItem[]>` to act as the single source of truth.
*   Exposes `cartItems$` as an Observable stream.
*   Exposes derived reactive properties:
    *   `cartCount$`: Computes the sum of all item quantities dynamically.
    *   `cartTotal$`: Computes the absolute cart value (`price * quantity`).
*   Food cards update the cart seamlessly; if an item is already present, its quantity increments.

### C. Sticky Cart Bar
*   When a user is on the Menu page and adds an item, a floating sticky cart bar slides up from the bottom showing the cumulative price, quantity badge, and a button to view the cart page. This ensures high-impact conversion.

### D. Checkout & WhatsApp Ordering
*   On the `/cart` page, the user reviews items and fills in their **Full Name** and **WhatsApp Mobile Number** using Angular Reactive Forms.
*   Upon submission, [order.service.ts](file:///d:/Biryani%20Website/src/app/services/order.service.ts) generates a custom human-readable Order ID in the format: `BRY-YYYYMMDD-HHmmss`.
*   The application routes the user to `/order-confirmation`, passing the invoice breakdown.
*   A CTA button prompts the user to **"Send Order To WhatsApp"**. It formats the message beautifully using emojis and redirects them to the official restaurant WhatsApp number (`918954040631`).

#### WhatsApp Message Template:
```text
New Order — Badshah Veg Biryani

Order ID: BRY-20260604-153049
Date: 04-Jun-2026
Time: 03:30 PM

Customer Details
Name: John Doe
Phone: 9876543210
Order Type: Delivery

Items Ordered
- Full Plate Biryani x 2 = Rs. 100
- Chaap x 1 = Rs. 20

Total Amount: Rs. 120

Special Instructions: Make it spicy

Owner Action Required
Reply with:
CONFIRM - to confirm order
CANCEL - to reject order

Pickup/Dine-in time will be communicated after confirmation.
```

### E. Scannable QR Code Menu
*   The homepage features an interactive, dynamic QR code container wrapper.
*   The QR code image points directly to the live deployed menu: `https://biryani-website-three.vercel.app/menu`.
*   The QR code image asset is pre-generated at 300x300px and stored locally at [menu-qr.png](file:///d:/Biryani%20Website/src/assets/images/menu-qr.png) to guarantee fast loading without relying on external APIs at runtime.

---

## 4. Search Engine Optimization (SEO) & Performance

### Static SEO Info (`index.html`):
The root `index.html` contains static fallbacks:
*   Standard viewport parameters for responsive performance.
*   Meta title, description, and keywords targeting search queries like "Badshah Veg Biryani, veg biryani Muradnagar, best biryani Muradnagar, soya chaap".
*   OpenGraph (`og:title`, `og:description`, `og:site_name`, `og:image`) and Twitter Card elements for optimized social media sharing previews.

### Dynamic SEO Engine (`SeoService`):
*   In [app.routes.ts](file:///d:/Biryani%20Website/src/app/app.routes.ts), each route has custom values inside its `data: { description: '...' }` definition and `title: '...'`.
*   [seo.service.ts](file:///d:/Biryani%20Website/src/app/services/seo.service.ts) subscribes to router `NavigationEnd` events, extracts the active route's `description` properties, and uses Angular's `Meta` utility to update `<meta name="description">`, `og:description`, and `twitter:description` tags dynamically on page transitions.

### Performance Optimizations:
1.  **WebP Image Assets:** All PNG/JPG assets are converted to `.webp` format, lowering initial page load payload significantly.
2.  **Lazy Loading Images:** Every `<img>` tag in the HTML pages implements the standard `loading="lazy"` attribute, delaying offscreen image fetches.
3.  **Modern Fonts:** Styled with premium Google Web Fonts ("Outfit") to guarantee premium visual appeal while skipping heavy browser render weight.

---

## 5. Cypress Testing Configuration & Execution

### Setup and Directory Structure:
Cypress tests are situated in the `./cypress` directory:
*   `cypress/e2e/home.cy.ts`: Verifies structural accuracy of landing assets.
*   `cypress/e2e/menu.cy.ts`: Checks dynamic items integration into the Cart state.
*   `cypress/e2e/checkout.cy.ts`: Simulates the complete order process, reactive forms validity validation, navigation, and invoice matching.

### How to Run Tests:
1.  **Open Cypress Test Runner (Interactive Interface):**
    ```bash
    npm run cypress:open
    ```
2.  **Run Tests Headlessly (Terminal-only Execution):**
    ```bash
    npm run cypress:run
    ```

---

## 6. Comprehensive Implementation Plan (From Scratch)

If you need to rebuild or duplicate this project from scratch, follow this phased checklist:

### Phase 1: Angular Setup & Scaffolding
1.  Initialize a new standalone Angular application:
    ```bash
    npx -y @angular/cli@latest new biryani-website --standalone --style=css --routing
    ```
2.  Install required dependencies:
    ```bash
    npm install bootstrap bootstrap-icons
    npm install -D cypress @cypress/schematic
    ```
3.  Configure Global Styles: Import Bootstrap stylesheet inside [styles.css](file:///d:/Biryani%20Website/src/styles.css) and configure core design tokens (`--primary-custom`, `--secondary-custom`, HSL layouts).

### Phase 2: Domain Data Models & Core Services
1.  Create schemas under `src/app/models/` for `MenuItem`, `CartItem`, and `Order`.
2.  Implement `MenuService` to supply mock/live menu dishes.
3.  Implement `CartService` using RxJS `BehaviorSubject` to drive add, update, increment, decrement, and clear cart states.
4.  Implement `OrderService` for generating sequence Order IDs and template strings for the WhatsApp message.
5.  Implement `SeoService` to wire dynamic route meta changes.

### Phase 3: Shared Components & Global Layouts
1.  Generate core layout scaffolding components:
    ```bash
    ng generate component shared/navbar
    ng generate component shared/footer
    ng generate component shared/hero-banner
    ng generate component shared/food-card
    ```
2.  Populate `navbar` containing dynamic badge observers from `CartService.cartCount$`.
3.  Fill `food-card` with visual tag classes, customizable price blocks, and +/- state triggers.

### Phase 4: Route Pages Implementation
1.  Generate route pages:
    ```bash
    ng generate component pages/home
    ng generate component pages/menu
    ng generate component pages/cart
    ng generate component pages/about
    ng generate component pages/gallery
    ng generate component pages/reviews
    ng generate component pages/contact
    ng generate component pages/order-confirmation
    ```
2.  Set up [app.routes.ts](file:///d:/Biryani%20Website/src/app/app.routes.ts) using `loadComponent` parameters.
3.  Incorporate the reactive Checkout Form on `/cart`, ensuring strict field validation (`Validators.required`, pattern restrictions).

### Phase 5: Verification & E2E Validation
1.  Boot the application locally:
    ```bash
    npm run start
    ```
2.  Execute Cypress spec runs to guarantee that state operations, routes, maps URL targets, and WhatsApp redirect buttons are fully correct.
