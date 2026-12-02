<?php

session_start();

// if you arent logged in then it sends you back to the login page
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

require 'dbConnect.php';

$categoryLabels = [
    "shipping" => "Shipping boxes",
    "labels" => "Labels & stickers",
    "print" => "Business print",
];

// get every product plus the name of its supplier;
$result = mysqli_query($dbc,
    "SELECT p.sku, p.name, p.description, p.category, p.price, p.unit, p.image, p.image_alt, s.name AS supplier_name
    FROM pp_products p JOIN pp_suppliers s ON s.id = p.supplier_id
    ORDER BY p.id"
);

?>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Products - PackPrint</title>
    <link rel="stylesheet" href="css/global.css" />
    <link rel="stylesheet" href="css/styles.css" />
    <link rel="stylesheet" href="css/products.css" />
</head>
<body>
    <header class="site-header">
        <div class="container nav-wrap">
            <a class="brand" href="dashboard.html">
                <span class="brand-mark">P</span>
                <span>Pack<span class="brand-accent">Print</span></span>
            </a>
            <nav id="primary-nav" class="primary-nav">
                <a href="dashboard.html">Home</a>
                <a class="active" href="products.php">Products</a>
                <a href="suppliers.html">Suppliers</a>
                <a href="orders.php">Orders</a>
                <a class="nav-cart" href="cart.html">Cart <span id="cart-count" class="count">0</span></a>
                <a class="button button-small" href="account.php">My Account</a>
            </nav>
        </div>
    </header>
    <main id="main" class="container page-main">
        <div class="page-intro">
            <p class="eyebrow">PRODUCT CATALOG</p>
            <h1>Find the right fit for your next order.</h1>
            <p>Explore illustrative products across packaging and print. Use search and category filters to narrow the catalog.</p>
        </div>
        <div class="catalog-toolbar">
            <label class="search-box">
                <span class="visually-hidden">Search products</span>
                <input id="product-search" type="search" placeholder="Search boxes, labels, business cards..." oninput="filterProducts()" /> 
            </label>
            <label class="filter-label">
                Category
                <select id="category-filter" onchange="filterProducts()">
                    <option value="">All categories</option>
                    <option value="shipping">Shipping boxes</option>
                    <option value="labels">Labels &amp; stickers</option>
                    <option value="print">Business print</option>
                </select>
            </label>
        </div>
        <p id="results-message" class="results-message">Showing all products</p>
        <div id="product-grid" class="product-grid">
            <?php while ($p = mysqli_fetch_assoc($result)): ?>
            <article class="product-card" data-category="<?php print htmlspecialchars($p['category']) ?>" data-name="<?php print htmlspecialchars(strtolower($p['name'])) ?>">
                <div class="product-art">
                    <img src="images/<?php print htmlspecialchars($p['image']) ?>" alt="<?php print htmlspecialchars($p['image_alt']) ?>">
                </div>
                <div class="product-meta">
                    <span class="pill"><?php print htmlspecialchars($categoryLabels[$p['category']] ?? $p['category']) ?></span>
                    <span class="supplier-label"><?php print htmlspecialchars($p['supplier_name']) ?></span>
                </div>
                <h2><?php print htmlspecialchars($p['name']) ?></h2>
                <p><?php print htmlspecialchars($p['description']) ?></p>
                <div class="product-bottom">
                    <strong>
                        $<?php print number_format($p['price'], 2) ?>
                        <small>/<?php print htmlspecialchars($p['unit']) ?></small>
                    </strong>
                    <button class="button button-small" data-id="<?php print htmlspecialchars($p['sku']) ?>" data-name="<?php print htmlspecialchars($p['name']) ?>" data-price="<?php print htmlspecialchars($p['price']) ?>" type="button" onclick="addToCart(this)">Add to cart</button>
                </div>
            </article>
            <?php endwhile; ?>
        </div>
        <div class="notice">
            <strong>Prototype pricing:</strong> These prices and supplier listings are fictional examples for the concept of PackPrint, not real offers
        </div> 
    </main>
    <footer class="site-footer">
        <div class="container footer-bottom">
            <span>© 2026 PackPrint concept</span>
            <span>
                <a href="dashboard.html">Home</a>
                ·
                <a href="suppliers.html">
                    Suppliers
                </a>
                ·
                <a href="cart.html">Cart</a>
            </span>
        </div>
    </footer>
    <script src="js/global.js"></script>
    <script src="js/products.js"></script>
</body>
</html>