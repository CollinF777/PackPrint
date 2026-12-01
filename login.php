<?php

// we start the session since we will be changing session variables here
session_start();

require 'dbConnect.php';

// if someone opening this page we just send them back to the form
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

$email = strtolower(trim($_POST['email']));
$password = $_POST['password'];

$stmt = mysqli_prepare($dbc, "SELECT id, business_name, contact_name, password_hash FROM pp_users WHERE email = ?");
mysqli_stmt_bind_param($stmt, "s", $email);
mysqli_stmt_execute($stmt);
// this puts each column of the row we get back into the variables
mysqli_stmt_bind_result($stmt, $id, $businessName, $contactName, $hash);

// fetch just tries to find a user with that email and then verifies the password
if (mysqli_stmt_fetch($stmt) && password_verify($password, $hash)) {
    // we save the users info across the session so the data can move between pages
    $_SESSION['user_id'] = $id;
    $_SESSION['business_name'] = $businessName;
    $_SESSION['contact_name'] = $contactName;

    mysqli_stmt_close($stmt);
    mysqli_close($dbc);
    header('Location: dashboard.html');
    exit;
}

mysqli_stmt_close($stmt);
mysqli_close($dbc);

// we start the styled page down here so it doesnt get styled if we get sent to a different pag
require 'top.php';

print "<h1>Invalid email or password</h1>";
print "<br /><a href='index.html'>Try again</a>";
print "<br /><a href='createAcc.html'>Create an account</a>";

print $bottom;

?>