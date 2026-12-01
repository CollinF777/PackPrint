<?php

session_start();
// remove all saved user data
session_destroy();

require 'top.php';

print "<h1>Logged out</h1>";
print "<br /><a href='index.html'>Log in again</a>";

// empties any items in the users cart
print "<script>localStorage.removeItem('packprint-cart');</script>";

print $bottom;

?>