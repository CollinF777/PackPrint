<?php

/*
Shared page layout for PHP pages that print a result
This is meant to provide a consistent layout for all pages that display a result.
*/
print "<!DOCTYPE html>
<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"en\" lang=\"en\">
<head>
    <meta charset='UTF-8' />
    <meta name='viewport' content='width=device-width, initial-scale=1.0' />
    <title>PackPrint</title>
    <link rel='stylesheet' href='css/global.css' />
    <link rel='stylesheet' href='css/auth.css' />
    <style>
        html {
            background: #202020;
        }

        body {
            min-height: 100vh;
            min-height: 100dvh;
            display: flex;
            flex-direction: column;
        }

        .login-container {
            flex: 1;
        }
            
        /* spacing and links for the messages inside the card */
        .login-heading {
            line-height: 1.6;
        }
        
        .login-heading a {
            color: var(--red);
            font-weight: bold;
        }
    </style>
</head>
<body>
    <header>
        <div class='container nav-wrap'>
            <p class='brand'>PackPrint</p>
        </div>
    </header>
    <main class='login-container'>
        <div class='login-card'>
            <div class='login-heading'>
";

/*
This is just for end of the page
Its a variable so any sections (like a die()) can add to it
*/
$bottom = "
            </div>
        </div>
    </main>
    <footer class='site-footer'>
        <p>PackPrint © 2026</p>
    </footer>
</body>
</html>";

?>