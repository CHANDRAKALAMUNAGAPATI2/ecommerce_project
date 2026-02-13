<?php
require 'db11.php'; // Include the database connection file

// Initialize the error message variable
$error_message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the user inputs
    $username = filter_input(INPUT_POST, 'username', FILTER_SANITIZE_STRING);
    $password = $_POST['password'];
    $email = $_POST['email'];

    // Check if any required field is empty
    if (empty($username) || empty($password) || empty($email)) {
        $error_message = 'All fields are required.';
    } else {
        // Hash the password before storing it in the database
        $hashed_password = password_hash($password, PASSWORD_DEFAULT);

        // Prepare SQL query to insert the new user into the users table
        $stmt = $conn->prepare("INSERT INTO users (username, passwordd, email) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $username, $hashed_password, $email);

        // Execute the query and check if it was successful
        if ($stmt->execute()) {
            // Redirect to the login page upon successful registration
            header("Location: login11.php");
            exit(); // Ensure no further code executes after the redirect
        } else {
            $error_message = "Error: " . $stmt->error;
        }

        // Close the prepared statement
        $stmt->close();
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: rgb(230,230,230);
            background-image: url("bgimg1.jpg");
            background-repeat:no-repeat;
            background-size:cover;
        
        
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .form-container {
  width: 300px;
  margin: 100px auto;
  padding: 20px;
  background: rgba(255, 255, 255, 0.3); /* White with 70% transparency */
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-container h2 {
  text-align: center;
  margin-bottom: 20px;
}

.form-container input[type="text"],
.form-container input[type="email"],
.form-container input[type="password"] {
  width: 90%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 10px;
  background:transparent;
}

.form-container button {
  width: 98%;
  padding: 8px;
  background-color: #007BFF;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size:19px;
}

.form-container button:hover {
  background-color: #0056b3;
}
.error-message {
            color: red;
            margin-top: 10px;
        }
        .switch-link{
            text-align: center;
            margin-top: 15px;
            font-size: 20px;
        }
        .switch-link a{
            display:block;
            color: white;
            text-decoration: none;
            font-weight: bold;
            font-size:18px;
        }
        .switch-link a:hover{
            text-decoration: underline;
        }
    
    </style>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/js/all.min.js" integrity="sha512-b+nQTCdtTBIRIbraqNEwsjB6UvL3UEMkXnhzd8awtCYh0Kcsjl9uEgwVFVbhoj3uu1DO1ZMacNvLoyJJiNfcvg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    
</head>
<body>
    <div class="form-container">
    <form method="POST" action="signup11.php">
        <h2>Sign Up</h2>
        <i class="fa-solid fa-user"></i>
        
        <label for="username">Username:</label>
        <input type="text" name="username" id="username" required>
        <i class="fa-solid fa-envelope"></i>
        
        <label for="email">Email:</label>
        <input type="email" name="email" id="email" required>
        
        <i class="fa-solid fa-lock"></i>
        <label for="password">Password:</label>
        <input type="password" name="password" id="password" required>
        
        <button type="submit">Sign Up</button>
        
        
        <?php if (!empty($error_message)): ?>
            <div class="error-message"><?= htmlspecialchars($error_message) ?></div>
        <?php endif; ?>
        <div class="switch-link">
            Already have an account? <a href="login11.php">Login here</a>
        </div>
    
    </form>
        </div>
</body>
</html>
