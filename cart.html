<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shopping Cart</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/js/all.min.js" integrity="sha512-b+nQTCdtTBIRIbraqNEwsjB6UvL3UEMkXnhzd8awtCYh0Kcsjl9uEgwVFVbhoj3uu1DO1ZMacNvLoyJJiNfcvg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            padding: 0;
            margin: 0;
        }

        .navbar {
            background-color: #333;
            padding: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 100;
        }

        .nav-left, .nav-right {
            display: flex;
            align-items: center;
        }

        .nav-item {
            color: white;
            text-decoration: none;
            margin: 0 15px;
            font-size: 30px;
        }

        .nav-item:hover {
            color: #3498DB;
            font-size: 40px;
        }

        h1 {
            color: white;
        }

        .cart-container {
            max-width: 600px;
            margin: 1.5in auto 0;
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
        }

        h2 {
            text-align: center;
            color: #333;
        }

        #cart-list {
            margin-top: 20px;
        }

        .cart-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #fff;
            padding: 10px;
            margin: 10px 0;
            border-radius: 5px;
            box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.1);
        }

        .cart-item p {
            margin: 0;
            font-size: 16px;
        }

        .remove-button {
            background: red;
            color: white;
            border: none;
            padding: 8px 12px;
            cursor: pointer;
            border-radius: 5px;
        }

        .remove-button:hover {
            background: darkred;
        }

        #total-price {
            font-size: 1.2em;
            font-weight: bold;
            text-align: center;
            margin-top: 20px;
        }

        .empty-cart-message {
            text-align: center;
            font-size: 18px;
            color: #666;
            margin-top: 20px;
            font-weight: bold;
        }

        .buttons-container {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: 20px;
        }

        .action-button {
            padding: 10px 15px;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            text-decoration: none;
            color: white;
            text-align: center;
            min-width: 120px;
        }

        .back-button {
            background: blue;
        }

        .back-button:hover {
            background: darkblue;
        }

        .clear-cart-button {
            background: red;
            border: none;
        }

        .clear-cart-button:hover {
            background: darkred;
        }

        .buy-now-button {
            background: green;
            border: none;
        }

        .buy-now-button:hover {
            background: darkgreen;
        }

    </style>
</head>
<body>
  <header class="navbar">
    <div class="nav-left">
      <a href="home.html" class="nav-item"><i class="fas fa-home"></i></a>
    </div>
    <h1>Shopping Cart🛒</h1>
    <div class="nav-right">
      <a href="index.html" class="nav-item"><i class="fas fa-shopping-bag"></i></a>
      <a href="wishlist.html" class="nav-item"><i class="fas fa-heart"></i></a>
      <a href="cart.html" class="nav-item"><i class="fas fa-shopping-cart"></i></a>
    </div>
  </header>

    <div class="cart-container">
        <h2>Your Cart</h2>
        <div id="cart-list"></div>
        <p id="total-price">Total: $0.00</p>
        <p id="empty-cart-message" class="empty-cart-message" style="display: none;">Cart is empty, add some items</p>

        <div class="buttons-container">
            <a href="index.html" class="action-button back-button">Back to Shopping</a>
            <button class="action-button clear-cart-button" onclick="clearCart()">Clear Cart</button>
            <button class="action-button buy-now-button" onclick="buyNow()">Buy Now</button>
        </div>
    </div>

    <script>
        document.addEventListener("DOMContentLoaded", function () {
            displayCart();
        });

        function displayCart() {
            const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
            const cartList = document.getElementById("cart-list");
            const totalPriceElem = document.getElementById("total-price");
            const emptyCartMessage = document.getElementById("empty-cart-message");

            cartList.innerHTML = "";
            let totalPrice = 0;

            if (cartItems.length === 0) {
                emptyCartMessage.style.display = "block";
                totalPriceElem.textContent = "Total: $0.00";
                return;
            } else {
                emptyCartMessage.style.display = "none";
            }

            cartItems.forEach((item, index) => {
                const cartItem = document.createElement("div");
                cartItem.className = "cart-item";
                cartItem.innerHTML = `
                    <p><strong>${item.name}</strong> - $${(item.price * item.quantity).toFixed(2)} (x${item.quantity})</p>
                    <button class="remove-button" onclick="removeFromCart(${index})">Remove</button>
                `;
                cartList.appendChild(cartItem);
                totalPrice += item.price * item.quantity;
            });

            totalPriceElem.textContent = `Total: $${totalPrice.toFixed(2)}`;
        }

        function removeFromCart(index) {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCart();
        }

        function clearCart() {
            localStorage.removeItem("cart");
            displayCart();
        }

        function buyNow() {
            const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
            if (cartItems.length === 0) {
                alert("Your cart is empty! Please add some items before proceeding.");
            } else {
                window.location.href = "order.html";
            }
        }
    </script>
</body>
</html>
