<?php

session_start();

// only logged in users can place an order
if (!isset($_SESSION['user_id'])) {
    header('Location: index.html');
    exit;
}

require 'top.php';

require 'dbConnect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $userId = (int) $_SESSION['user_id'];

    $business = trim($_POST['business']);
    $contact = trim($_POST['contact']);
    $email = strtolower(trim($_POST['email']));
    $phone = trim($_POST['phone']);
    $address = trim($_POST['address']);
    $city = trim($_POST['city']);
    $zip = trim($_POST['zip']);
    $notes = trim($_POST['notes']);

    $back = " <a href='checkout.html'>Go back</a>";

    if ($business == "" || $contact == "" || $address == "" || $city == "" || $zip == "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Invalid order details." . $back);
    }

    // checkout.js makes the cart a JSON string, so this puts it back into an array
    $cart = json_decode($_POST['cart'], true);
    if (!is_array($cart) || count($cart) == 0) {
        die("Your cart is empty." . $back);
    }

    /*
    We only use the sku (product id) and quantity from the cart
    The browser could send any price it wants, so we need to look up the real price in the database
    This prevents tampering with the prices from hackers.
    */
    $lookup = mysqli_prepare($dbc, "SELECT id, name, price, supplier_id FROM pp_products WHERE sku = ?");
    $items = array();
    $total = 0;

    foreach ($cart as $item) {
        /*
        Note that this is the cart array, NOT the database
        so when it says something like 'id' it means the items id section in the array
        NOT the id column in the database
        This is because the id in the cart array is going to be something like
        'id': 'box'
        */
        if (!is_array($item) || !isset($item['id']) || !isset($item['quantity'])) {
            die("Invalid item in your cart." . $back);
        }
        $sku = (string) $item['id'];
        $qty = filter_var($item['quantity'], FILTER_VALIDATE_INT);
        if ($qty === false || $qty < 1) {
            die("Invalid quantity in your cart." . $back);
        }

        mysqli_stmt_bind_param ($lookup, "s", $sku);
        mysqli_stmt_execute($lookup);
        mysqli_stmt_store_result($lookup);
        mysqli_stmt_bind_result($lookup, $productId, $productName, $price, $supplierId);

        if (!mysqli_stmt_fetch($lookup)) {
            die("A product in your cart is no longer available." . $back);
        }
        mysqli_stmt_free_result($lookup);

        $items[] = array('id' => $productId, 'name' => $productName, 'price' => $price, 'supplier' => $supplierId, 'qty' => $qty);
        $total = $total + ($price * $qty);
    }
    mysqli_stmt_close($lookup);
    $total = round($total, 2);

    // save the order itself first
    $stmt = mysqli_prepare($dbc, "INSERT INTO pp_orders (user_id, total, buyer_business, contact, email, phone, address, city, zip, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "idssssssss", $userId, $total, $business, $contact, $email, $phone, $address, $city, $zip, $notes);

    if (mysqli_stmt_execute($stmt)) {
        // get the id of new order
        $orderId = mysqli_insert_id($dbc);

        $itemStmt = mysqli_prepare($dbc, "INSERT INTO pp_order_items (order_id, product_id, supplier_id, product_name, unit_price, quantity) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($items as $i) {
            mysqli_stmt_bind_param($itemStmt, "iiisdi", $orderId, $i['id'], $i['supplier'], $i['name'], $i['price'], $i['qty']);
            mysqli_stmt_execute($itemStmt);
        }
        mysqli_stmt_close($itemStmt);

        print "<h1>Order placed successfully</h1>";
        print "Order number: PP-" . (1000 + $orderId) . "<br />";
        foreach ($items as $i) {
            print htmlspecialchars($i['name']) . " x " . $i['qty'] . "<br />";
        }
        print "Total: $" . number_format($total, 2) . "<br />";
        print "(This is a demo, im not taking any of your money, unless you want me to Owusu)<br />";

        // if we get to this point our order went through so we need to empty the cart
        print "<script>localStorage.removeItem('packprint-cart');</script>";
    }
    else {
        print "<h1>Error placing order</h1>";
    }

    mysqli_stmt_close($stmt);
}

mysqli_close($dbc);

print "<br /><a href='orders.php'>View my orders</a>";
print "<br /><a href='products.php'>Keep shopping</a>";

print $bottom;

?>