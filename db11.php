
<?php
// Database configuration
$host = 'localhost'; // Database server
$username = 'root'; // Database username
$password = 'chandhu@2S'; // Database password
$dbname = 'user_authentication'; // Database name (same as the one used in the SQL statement)

$conn = new mysqli($host, $username, $password, $dbname);

// Check the connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>

