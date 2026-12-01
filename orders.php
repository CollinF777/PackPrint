<?php

session_start();

// if you arent logged in then it sends you back to the login page
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

require 'dbConnect.php';

// turn the id into a number so only a number ever gets into the query
$userId = (int) $_SESSION['user_id'];

$statusLabels = [
    'received' => ['label' => 'Received', 'class' =>'status-pending'] ,
    'in_production' => ['label' => 'In production', 'class' => 'status-live'],
    'awaiting-dispatch' => ['label' => 'Awaiting dispatch', 'class' => 'status-pending'],
    'delivered' => ['label' => 'Delivered', 'class' => 'status-complete'],
];

/*
GROUP_CONCAT joins every item and supplier of one order into one line of text
WHERE o.user_id = $userId is how we are stopping businesses from seeing orders for another business
*/
$result = mysqli_query($dbc,
    "SELECT o.id, o.created_at, o.total, o.status, GROUP_CONCAT(DISTINCT s.name ORDER BY s.name SEPARATOR ',') AS suppliers, GROUP_CONCAT(CONCAT(oi.product_name, ' x', oi.quantity) ORDER BY oi.id SEPARATOR ', ') AS items
    FROM pp_orders o JOIN pp_order_items oi ON oi.order_id = o.id JOIN pp_suppliers s ON s.id = oi.supplier_id
    WHERE o.user_id = $userId
    GROUP BY o.id, o.created_at, o.total, o.status
    ORDER BY o.created_at DESC, o.id DESC" 
);

?>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Orders - PackPrint</title>
    <link rel="stylesheet" href="css/global.css" />
    <link rel="stylesheet" href="css/styles.css" />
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
                <a href="products.php">Products</a>
                <a href="suppliers.html">Suppliers</a>
                <a class="active" href="orders.php">Orders</a>
                <a class="nav-cart" href="cart.html">Cart <span id="cart-count" class="count">0</span></a>
                <a class="button button-small" href="account.php">My Account</a>
            </nav>
        </div>
    </header>
    <main id="main" class="container page-main">
        <div class="page-intro">
            <p class="eyebrow">ORDER MANAGEMENT</p>
            <h1>Keep every order in view.</h1>
            <p>A single place to review order progress across supplier partners</p>
        </div>
        <div class="panel table-panel">
            <div class="table-heading">
                <h2>Recent orders</h2>
                <span class="status status-live"><?php print mysqli_num_rows($result) ?> total</span>
            </div>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Order</th>
                            <th>Date</th>
                            <th>Supplier</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (mysqli_num_rows($result) == 0): ?>
                            <tr>
                                <td colspan="6">No orders yet. <a href="products.php">Browse products</a> to place your first one.</td>
                        </tr>
                        <?php endif; ?>
                        <?php while ($o = mysqli_fetch_assoc($result)): ?>
                            <?php $status = $statusLabels[$o['status']] ?? ['label' => $o['status'], 'class' => 'status-pending']; ?>
                            <tr>
                                <td>#<?php print htmlspecialchars('PP-' . (1000 + $o['id'])) ?></td>
                                <td><?php print htmlspecialchars(date('M d, Y', strtotime($o['created_at']))) ?></td>
                                <td><?php print htmlspecialchars($o['suppliers']) ?></td>
                                <td><?php print htmlspecialchars($o['items']) ?></td>
                                <td><?php print htmlspecialchars('$' . number_format($o['total'], 2)) ?></td>
                                <td>
                                    <span class="status <?php print htmlspecialchars($status['class']) ?>"><?php print htmlspecialchars($status['label']) ?></span>
                                </td>
                            </tr>
                        <?php endwhile; ?>
                    </tbody>
                </table>
            </div>
            <p class="small-note">All orders and statuses shown are fictional examples. This page is just a concept, not actual live tracking.</p>
        </div>
        <section class="integration-panel">
            <div>
                <p class="eyebrow">REPEAT PURCHASING</p>
                <h2>Ordering the same supplies again?</h2>
                <p>A future version could save order templates and use supplier availability data to simplify replenishment.</p>
            </div>
            <a class="button" href="products.php">Browse catalog →</a>
        </section>
    </main>
    <footer class="site-footer">
        <div class="container footer-bottom">
            <span>© 2026 PackPrint concept</span>
            <a href="account.php">My account</a>
        </div>
    </footer>
    <script src="js/global.js"></script>
</body>
</html>