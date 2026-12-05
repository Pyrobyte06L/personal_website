<?php
// TEMPLATE. Create the real file ONLY on the server as htdocs/api/config.php
// (InfinityFree File Manager → htdocs/api → New File → config.php) and fill in your values.
// Never commit config.php — it contains the database password.
return [
    'db_host' => 'sqlXXX.infinityfree.com',      // "MySQL Hostname" in the InfinityFree panel
    'db_name' => 'if0_XXXXXXXX_portfolio',       // "MySQL DB Name"
    'db_user' => 'if0_XXXXXXXX',                 // "MySQL Username"
    'db_pass' => 'CHANGE_ME',                    // hosting account password
    'ip_salt' => 'CHANGE_ME_TO_A_LONG_RANDOM_STRING',
];
