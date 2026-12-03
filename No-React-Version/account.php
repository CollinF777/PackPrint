<?php

session_start();

// if you arent logged in then it sends you back to the login page
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

require 'dbConnect.php';

$userId = $_SESSION['user_id'];
$stmt = mysqli_prepare($dbc, 
"SELECT u.business_name, u.contact_name, COUNT(DISTINCT oi.order_id) as order_count, COUNT(DISTINCT oi.supplier_id) as supplier_count, COALESCE(SUM(oi.unit_price), 0) as total_spent
FROM pp_users u LEFT JOIN pp_orders o on u.id = o.user_id LEFT JOIN pp_order_items oi on o.id = oi.order_id
WHERE u.id = ?
GROUP BY u.id, u.business_name, u.contact_name");

if (!$stmt) {
    die("SQL Prepare Error: " . htmlspecialchars(mysqli_error($dbc)));
}

mysqli_stmt_bind_param($stmt, "i", $userId);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);
if (!$result) {
    die("SQL Get Result Error: " . htmlspecialchars(mysqli_stmt_error($stmt)));
}

$user_data = mysqli_fetch_assoc($result);
mysqli_stmt_close($stmt);

// explode is just phps split function so this splits the name on a space
$firstName = explode(' ', $user_data['contact_name'])[0];
$lastName = explode(' ', $user_data['contact_name'])[1];

?>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Account - PackPrint</title>
    <link rel="stylesheet" href="css/global.css" />
    <link rel="stylesheet" href="css/styles.css" />
    <link rel="stylesheet" href="css/account.css" />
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
                <a href="orders.php">Orders</a>
                <a class="nav-cart" href="cart.html">Cart <span id="cart-count" class="count">0</span></a>
                <a class="button button-small active-button" href="account.php">My Account</a>
            </nav>
        </div>
    </header>
    <main id="main" class="container page-main">
        <div class="page-intro">
            <p class="eyebrow">CUSTOMER WORKSPACE</p>
            <h1>Your business, all in one place.</h1>
            <p>This account page sketches the kind of workspace a registered PackPrint customer could use.</p>
        </div>
        <div class="account-grid">
            <section class="panel account-welcome">
                <div class="avatar"><?php print $firstName[0] . $lastName[0]; ?></div>
                <p class="eyebrow"><?php print $user_data['business_name']; ?></p>
                <h2>Welcome back, <?php print $firstName; ?>.</h2>
                <p>Manage company details, review purchasing activity, and get help with an order.</p>
                <div class="account-stats">
                    <div>
                        <strong><?php print $user_data['order_count']; ?></strong>
                        <span>Orders</span>
                    </div>
                    <div>
                        <strong><?php print $user_data['supplier_count']; ?></strong>
                        <span>Past suppliers</span>
                    </div>
                    <div>
                        <strong>$<?php print number_format($user_data['total_spent'], 2); ?></strong>
                        <span>Total spent</span>
                    </div>
                </div>
                <a class="button" href="orders.php">View orders →</a>
                <br />
                <br />
                <a class="button" href="logout.php" onclick="return logout();">Logout</a>
            </section>
            <section class="panel form-panel">
                <h2>Contact the PackPrint team</h2>
                <p>Use this sample form to demonstrate client-side form handling</p>
                <form id="contact-form" onsubmit="return sendMessage();">
                    <label>
                        Work email
                        <input id="email" name="email" type="email" required="required" placeholder="you@business.com" />
                    </label>
                    <label>
                        What can we help with?
                        <select name="topic" required="required">
                            <option value="">Choose a topic</option>
                            <option>Product question</option>
                            <option>Supplier integration</option>
                            <option>Order support</option>
                            <option>Account setup</option>
                        </select>
                    </label>
                    <label>
                        Message
                        <textarea name="message" rows="4" required="required" placeholder="Tell us a little about your request"></textarea>
                    </label>
                    <button class="button" type="submit">Send demo message →</button>
                    <p id="contact-message" class="form-message"></p>
                </form>
            </section>
        </div>
        <div class="notice">
            <strong>Security note:</strong> Real customer accounts would have secure authentication, authorization, server-side validation, and privacy protections.
        </div>
    </main>
    <footer class="site-footer">
        <div class="container footer-bottom">
            <span>© 2026 PackPrint concept</span>
            <a href="dashboard.html">Back to home</a>
        </div>
    </footer>

    <script src="js/global.js"></script>
    <script src="js/validation.js"></script>
    <script src="js/account.js"></script>
</body>
</html>