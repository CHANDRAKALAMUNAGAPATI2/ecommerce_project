<?php
require 'db11.php'; // Include the database connection file
session_start(); // Start the session to track the user's login status

// Initialize the error message variable
$error_message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Sanitize the inputs
    $username = filter_input(INPUT_POST, 'username', FILTER_SANITIZE_STRING);
    $password = $_POST['password'];

    if ($username && $password) {
        // Check database connection
        if ($conn) {
            // Prepare the SQL statement
            $stmt = $conn->prepare("SELECT id, passwordd FROM users WHERE username = ?");

            if ($stmt) {
                $stmt->bind_param("s", $username);
                $stmt->execute();
                $stmt->store_result();

                if ($stmt->num_rows > 0) {
                    $stmt->bind_result($user_id, $hashed_password);
                    $stmt->fetch();

                    // Verify the password
                    if (password_verify($password, $hashed_password)) {
                        // Regenerate session ID for security
                        session_regenerate_id();

                        // Set session variables
                        $_SESSION['user_logged_in'] = true;
                        $_SESSION['user_id'] = $user_id;
                        $_SESSION['username'] = $username;

                        // Redirect to the HTML file after successful login
                        header("Location:home.html");
                        exit();
                    } else {
                        $error_message = "Invalid username or password.";
                    }
                } else {
                    $error_message = "Invalid username or password.";
                }

                $stmt->close();
            } else {
                $error_message = "Failed to prepare the statement.";
            }
        } else {
            $error_message = "Database connection error.";
        }
    } else {
        $error_message = "Please fill in all fields.";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/js/all.min.js" integrity="sha512-b+nQTCdtTBIRIbraqNEwsjB6UvL3UEMkXnhzd8awtCYh0Kcsjl9uEgwVFVbhoj3uu1DO1ZMacNvLoyJJiNfcvg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <style>
        body {
            font-family: Arial, sans-serif;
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
  padding: 10px;
  background-color: #007BFF;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

.form-container button:hover {
  background-color: #0056b3;
}

    .error-message {
            color: red;
            margin-top: 10px;
        }
        .switch-link {
            text-align: center;
            margin-top: 15px;
            font-size: 16px;
        }
        .switch-link a {
            color: white;
            text-decoration: none;
            font-weight: bold;
        }
        .switch-link a:hover {
            text-decoration: underline;
        }
    
    </style>
</head>
<body>
    <div class="form-container">
<form method="POST" action="login11.php">
        <h2>Login</h2>
        
        <i class="fa-solid fa-user"></i>
        <label for="username">Username:</label>
        
 
        <input type="text" name="username" id="username" required>
       
        <i class="fa-solid fa-lock"></i>
        <label for="password">Password:</label>
    
        <input type="password" name="password" id="password" required>
        <button type="submit">Login</button>
        <?php if (isset($error_message)): ?>
            <div class="error-message"><?= htmlspecialchars($error_message) ?></div>
        <?php endif; ?>
        <div class="switch-link">
            Don't have an account? <a href="signup11.php">Sign up here</a>
        </div>
    </form>
        </div>
</body>
</html> 