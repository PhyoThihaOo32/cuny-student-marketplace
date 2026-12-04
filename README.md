# CUNY Student Marketplace

A student marketplace demo built with HTML, CSS, and vanilla JavaScript for CIS 385. Browse affordable secondhand textbooks, furniture, accessories, and miscellaneous items, save selections in a shopping cart, and complete a simulated checkout.

![CUNY Student Marketplace campus illustration](img/campus.png)

## Features

- Four product categories with 12 sample listings each, including free items.
- Product cards with images, descriptions, prices, and an Add to Cart toggle.
- A cart saved in `localStorage` that persists across page refreshes and navigation.
- Cart updates across open tabs, individual item removal, item counts, and totals.
- Empty-cart feedback and disabled checkout controls when the cart is empty.
- Simulated checkout that clears the cart and opens a thank-you page.
- Responsive layouts, shared navigation, visible keyboard focus, and descriptive image text.
- Home, About, and Contact pages alongside the marketplace.

## Run locally

You need a modern browser. There are no packages to install or build steps to run.

1. Clone the repository and enter its directory:

   ```sh
   git clone https://github.com/PhyoThihaOo32/cuny-student-marketplace.git
   cd cuny-student-marketplace
   ```

2. Serve the project with Python 3:

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

3. Open [http://localhost:8000](http://localhost:8000).

You can also use an editor extension such as VS Code Live Server. Use the same hostname and port while browsing so all pages share the same saved cart. Stop the Python server with `Ctrl+C`.

## Try the shopping flow

1. Choose a category from the navigation.
2. Click **Add to Cart** on a product. Its button changes to **Item Added**; click again to remove it.
3. Open **Cart** to review selected items and the total.
4. Use **Remove** for an individual item or **Clear Cart** to empty the cart.
5. Click **Checkout** to clear the cart and open the confirmation page.
6. Select **Back to Marketplace** to continue browsing.

Each listing can appear once in the cart. Cart contents are stored under the browser's `cart` localStorage key and are specific to that browser and site origin.

## Project structure

```text
.
├── index.html                    # Home page
├── products_textbooks.html       # Textbooks category
├── products_furnitures.html      # Furniture category
├── products_accessories.html    # Accessories category
├── products_miscellaneous.html  # Miscellaneous category
├── cart.html                     # Cart and checkout
├── thankyou.html                 # Checkout confirmation
├── about.html                    # Marketplace background
├── contact.html                  # Contact interface
├── data/                         # Product arrays for each category
├── scripts/
│   ├── products.js               # Render products and toggle cart selections
│   └── cart.js                   # Render cart, calculate totals, and check out
├── styles/                       # Shared and page-specific stylesheets
└── img/                          # Branding, backgrounds, and product images
```

## Technology and customization

The application uses semantic HTML, CSS Flexbox and Grid, JavaScript DOM events, and the browser's localStorage API. It has no framework, backend, database, or external JavaScript dependencies.

To update listings, edit the relevant array in `data/`. Each item includes a unique `id`, `name`, `description`, numeric `price`, `image` path, and `alt` text. A price of `0` displays as **Free ($0.00)**. Put product images in the matching category folder under `img/products/`.

Shared page layout and navigation styles live in `styles/general.css`; individual page styles live in the other CSS files. Keep local links relative so the project works under a subdirectory as well as at a site's root.

## Demo scope

This is a coursework prototype. Checkout does not process payments or create an order. The Contact and chat controls are presentation only; they do not send messages. Accounts, seller submissions, inventory tracking, and a server-side database are not implemented.

## Contributing

For suggested improvements, open an issue or submit a focused pull request. Run the project locally and check category navigation, adding and removing items, cart persistence, totals, checkout, and narrow-screen layouts before submitting changes.

## Author

Created by [Phyo T. Oo](https://www.linkedin.com/in/phyothihaoo/) for CIS 385, Fall 2026.
