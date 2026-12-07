# PackPrint

<img width="1522" height="719" alt="image" src="https://github.com/user-attachments/assets/898ad415-bda2-449d-a9d1-eaefd223956c" />
 
A B2B printing and packaging e-marketplace. Businesses create an account, browse products from multiple suppliers, build a cart, and place orders they can track from one workspace.

## Versions
You may notice this project has an unusual directory setup. This is due to the fact that this webpage was actually made twice! The No-React-Version as you can guess, has no react. It was
made specifically based off the tech stack for CIS542 E-Commerce (XHTML, PHP, CSS, JS, MySQL) and the other version was made with next (next.js, typescript, tailwind CSS, and PostgreSQL). 
Both versions are available to be used and messed around with. If you wish to try the PHP version, simply move to that directory and follow the instructions in the README there. For the next
one, go into that directory and either run it locally or go to see it live at https://pack-print.vercel.app/ both versions have the same core concept but different takes on it.
 
## Features
 
- **Account system** – registration and login with hashed passwords (`password_hash` / `password_verify`) and PHP sessions; logged-in pages redirect unauthenticated visitors.
- **Product catalog** – products are loaded from the database with their supplier, with client-side search and category filtering (shipping, labels, print).
- **Shopping cart** – stored in the browser via `localStorage`, with quantity controls and live totals.
- **Checkout and orders** – the server re-checks every cart item against the database and uses the real prices, so prices sent by the browser are ignored.
- **Order history** – orders are listed with their items, suppliers, and status (Received, In production, Awaiting dispatch, Delivered).
- **Account page** – shows business and contact details plus order and supplier summary stats.
- **Supplier directory and sync dashboard** – concept pages that show how multi-supplier integration would work.
 
 
## Usage
 
1. Create an account from the login page.
2. Browse **Products**, search or filter by category, and add items to your cart.
3. Review the cart, then continue to **Checkout** and enter shipping details.
4. Place the order and follow its status under **Orders**.
   
## Database Overview
 
| Table | Purpose |
|-------|---------|
| `pp_users` | Business accounts (email, password hash) |
| `pp_suppliers` | Supplier partners |
| `pp_products` | Catalog items with price, category, image, and supplier |
| `pp_orders` | Orders with shipping details and status |
| `pp_order_items` | Line items, recording the product name and price at purchase time |
