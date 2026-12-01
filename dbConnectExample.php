<?php

//Copy this file to dbconnect.php and fill in your real information

//Set database connection information
define('DB_HOST', 'your-db-host');
define('DB_USER', 'your-db-username'); //MySQL credentials
define('DB_PASSWORD', 'your-db-password'); //MySQL credentials
define('DB_NAME', 'your-db-name'); //Specific database

//Database connection
$dbc = @mysqli_connect(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
       OR die('Connection error');

//Set the encoding
mysqli_set_charset($dbc, 'utf8');

?>