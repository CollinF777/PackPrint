<?php

// start the styled page
require 'top.php';

// get db connection
require 'dbConnect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // trim is just there to cleanup the whitespace
    $businessName = trim($_POST['businessName']);
    $contactName = trim($_POST['contactName']);
    // emails are typically case insenstive which is why i'm making it lowercase here
    // basically collin@blah.com is the same as COlLiN@blah.com
    $email = strtolower(trim($_POST['email']));
    $password = trim($_POST['password']);
    $confirmPassword = trim($_POST['confirmPassword']);

    # I know the html checks this already but html can be bypassed pretty easily so this is a safety net
    $back = " <a href='createAcc.html'>Go back</a>";

    if ($businessName == "" || $contactName == "") {
        die("Business name and contact name cannot be empty." . $back);
    }
    /*
    new function (I think, im pretty sure I havent used filter_var before) which means its time for me to overexplain
    filter_var just checks whether a value meets some rule
    so here the users enter email si being validated by a built-in email validation filter
    */
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Email is not valid." . $back);
    }
    if (strlen($password) < 8) {
        die("Password must be at least 8 characters long." . $back);
    }
    if ($password !== $confirmPassword) {
        die("Passwords do not match." . $back);
    }
    if (count(explode(" ", $contactName)) < 2) {
        die("Contact name must include a first and last name." . $back);
    }
    
    // check if theres already an existing account under this email
    $stmt = mysqli_prepare($dbc, "SELECT id FROM pp_users WHERE email = ?");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);
    if (mysqli_stmt_num_rows($stmt) > 0) {
        die("An account with that email already exists." . $back);
    }


    // hash the password, never store a reg password
    $hash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = mysqli_prepare($dbc, "INSERT INTO pp_users (business_name, contact_name, email, password_hash) VALUES (?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssss", $businessName, $contactName, $email, $hash);

    if (mysqli_stmt_execute($stmt)) {
        print "<h1>Account created successfully!</h1>";
        print "Welcome, " .htmlspecialchars($contactName) . " from " . htmlspecialchars($businessName) . "<br />";
    }
    else {
        print "<h1>Error creating account.</h1>";
    
    }

    mysqli_stmt_close($stmt);
}

mysqli_close($dbc);

print "<br /><a href='index.html'>Log in</a>";
print "<br /><a href='createAcc.html'>Create another account</a>";

// end styled page
print $bottom;

?>