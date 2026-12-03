# PackPrint

<img width="1523" height="714" alt="image" src="https://github.com/user-attachments/assets/874af1c6-b933-45e1-bd93-fcc5c559fa41" />
 
A B2B printing and packaging e-marketplace. Businesses create an account, browse products from multiple suppliers, build a cart, and place orders they can track from one workspace.
 
> **Status:** Work in progress. Core account, catalog, cart, and ordering flows are working against a MySQL database. The supplier directory and supplier sync pages are front-end concepts (no real supplier API is contacted).
 
## Features
 
- **Account system** – registration and login with hashed passwords (`password_hash` / `password_verify`) and PHP sessions; logged-in pages redirect unauthenticated visitors.
- **Product catalog** – products are loaded from the database with their supplier, with client-side search and category filtering (shipping, labels, print).
- **Shopping cart** – stored in the browser via `localStorage`, with quantity controls and live totals.
- **Checkout and orders** – the server re-checks every cart item against the database and uses the real prices, so prices sent by the browser are ignored.
- **Order history** – orders are listed with their items, suppliers, and status (Received, In production, Awaiting dispatch, Delivered).
- **Account page** – shows business and contact details plus order and supplier summary stats.
- **Supplier directory and sync dashboard** – concept pages that show how multi-supplier integration would work.
## Tech Stack
 
| Layer | Technology |
|-------|------------|
| Front end | XHTML, CSS, vanilla JavaScript |
| Back end | PHP (`mysqli` with prepared statements) |
| Database | MySQL / phpMyAdmin |
 
## Project Structure
 
```
PackPrint/
├── index.html            # Login page
├── createAcc.html / .php # Account registration
├── login.php, logout.php # Session handling
├── dashboard.html        # Home page after login
├── products.php          # Product catalog (DB-driven)
├── suppliers.html        # Supplier directory (concept)
├── sync.html             # Supplier sync dashboard (concept)
├── cart.html             # Shopping cart
├── checkout.html         # Shipping details form
├── placeOrder.php        # Validates cart and creates the order
├── orders.php            # Order history and status
├── account.php           # Account details and stats
├── top.php               # Shared layout for PHP result pages
├── dbConnectExample.php  # Template for database credentials
├── css/                  # Stylesheets
├── js/                   # Cart, validation, and page scripts
├── images/               # Product images
└── sql/schema.sql        # Tables and seed data
```
 
## Getting Started
 
### Prerequisites
 
- PHP 7.4 or newer with the `mysqli` extension
- MySQL or MariaDB
- A web server such as Apache or Nginx, or PHP's built-in server for local development
### Setup
 
1. **Clone the repo**
```bash
git clone https://github.com/CollinF777/PackPrint.git
cd PackPrint
```
 
2. **Create the database and load the schema**
```bash
mysql -u your-user -p -e "CREATE DATABASE packprint CHARACTER SET utf8mb4;"
mysql -u your-user -p packprint < sql/schema.sql
```
 
   The schema creates the `pp_users`, `pp_suppliers`, `pp_products`, `pp_orders`, and `pp_order_items` tables and seeds three suppliers and five products.
 
3. **Configure the database connection**
```bash
cp dbConnectExample.php dbConnect.php
```
 
   Edit `dbConnect.php` and set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`. Keep the filename exactly `dbConnect.php` (case-sensitive on Linux). It is listed in `.gitignore`, so your credentials won't be committed.
 
4. **Run the site**
```bash
php -S localhost:8000
```
 
   Open <http://localhost:8000>, create an account, and log in.
 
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
 
