const products = [
  { name: "iPhone 13", price: 799.00, category: "smartphones", image: "iPhone 13.jpg", description: "Latest iPhone with A15 chip, 5G support.", rating: 5.0, reviews: 230 },
  { name: "Samsung Galaxy S21", price: 899.00, category: "smartphones", image: "Samsung Galaxy S21.jpg", description: "Powerful smartphone with stunning display.", rating: 5.0, reviews: 150 },
  { name: "Google Pixel 6", price: 749.00, category: "smartphones", image: "Google Pixel 6.jpg", description: "Android phone with Google’s Tensor chip.", rating: 4.0, reviews: 120 },
  { name: "OnePlus 9", price: 729.00, category: "smartphones", image: "OnePlus 9.jpg", description: "Fast charging, sleek design, high performance.", rating: 3.5, reviews: 200 },
  { name: "iPad Air", price: 599.00, category: "tablets", image: "iPad Air.jpg", description: "Lightweight tablet with powerful performance.", rating: 4.0, reviews: 80 },
  { name: "Samsung Galaxy Tab S7", price: 649.00, category: "tablets", image: "Samsung Galaxy Tab S7.jpg", description: "Powerful tablet with a high refresh rate screen.", rating: 4.0, reviews: 130 },
  { name: "Microsoft Surface Pro 7", price: 799.00, category: "tablets", image: "Microsoft Surface Pro 7.jpg", description: "Convertible tablet with keyboard and stylus support.", rating: 3.5, reviews: 200 },
  { name: "Amazon Fire HD 10", price: 149.00, category: "tablets", image: "Amazon Fire HD 10.jpg", description: "Affordable tablet with a decent display.", rating: 3.0, reviews: 320 },
  { name: "Philips Sonicare Electric Toothbrush", price: 99.00, category: "accessories", image: "Philips Sonicare Electric Toothbrush.jpg", description: "Electric toothbrush for superior oral care.", rating: 4.0, reviews: 80 },
  { name: "Fitbit Charge 5", price: 179.00, category: "accessories", image: "Fitbit Charge 5.jpg", description: "Smart fitness tracker with built-in GPS.", rating: 4.0, reviews: 150 },
  
  { name: "MacBook Pro 16-inch Laptop", price: 2399.00, category: "laptops", image: "MacBook Pro 16-inch.jpg", description: "Powerful 16-inch laptop with M1 Pro chip.", rating: 3.0, reviews: 180 },
  { name: "Dell XPS 13 Laptop", price: 999.00, category: "laptops", image: "Dell XPS 13.jpg", description: "Compact and powerful laptop. Best for daily use and office purposes", rating: 3.0, reviews: 250 },
  { name: "HP Spectre x360", price: 1159.00, category: "laptops", image: "HP Spectre x360.jpg", description: "2-in-1 laptop with a beautiful design.", rating: 5.0, reviews: 160 },
  { name: "Microsoft Surface Laptop 4", price: 1399.00, category: "laptops", image: "Microsoft Surface Laptop 4.jpg", description: "Perfect laptop for business and everyday use.", rating: 3.5, reviews: 140 },
  { name: "Amazon Echo Dot (4th Gen)", price: 49.00, category: "accessories", image: "Amazon Echo Dot (4th Gen).jpg", description: "Smart speaker with Alexa built-in.", rating: 3.5, reviews: 350 },

  { name: "Razer BlackWidow V3", price: 129.00, category: "accessories", image: "Razer BlackWidow V3.jpg", description: "Mechanical gaming keyboard with RGB lighting.", rating: 4.5, reviews: 60 },
  { name: "Nikon D3500 DSLR Camera", price: 449.00, category: "accessories", image: "Nikon D3500 DSLR Camera.jpg", description: "Easy-to-use DSLR camera for beginners.", rating: 3.5, reviews: 220 },
  { name: "Apple AirPods Pro", price: 249.00, category: "accessories", image: "Apple AirPods Pro.jpg", description: "Noise-cancelling wireless earbuds.", rating: 5.0, reviews: 300 },
  { name: "Logitech MX Master 3", price: 99.00, category: "accessories", image: "Logitech MX Master 3.jpg", description: "Advanced wireless mouse for productivity.", rating: 4.5, reviews: 220 },
  { name: "Sony WH-1000XM4", price: 348.00, category: "accessories", image: "Sony WH-1000XM4.jpg", description: "Industry-leading noise cancellation headphones.", rating: 4.5, reviews: 180 },
 ];

// Function to display products
function displayProducts(products) {
  const productList = document.getElementById('product-list');
  productList.innerHTML = ''; // Clear existing products

  products.forEach((product) => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p>Price: $${product.price.toFixed(2)}</p>
      <p>Rating: ${generateStars(product.rating)} (${product.reviews} reviews)</p>

      <button class="add-to-cart" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
      <button class="wishlist-icon" onclick="toggleWishlist('${product.name}', this)">
        <span class="heart-icon">🤍</span>
      </button>
    `;
    productList.appendChild(productCard);
  });

  // Apply styles to the buttons and images
  applyStyles();
}

// Function to generate star ratings
function generateStars(rating) {
  const fullStars = Math.floor(rating); // Full stars
  const halfStar = rating % 1 >= 0.5 ? "⭐" : ""; // Half star if applicable
  return "⭐".repeat(fullStars) + halfStar;
}

// Toggle wishlist icon
function toggleWishlist(name, button) {
  const heartIcon = button.querySelector('.heart-icon');
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // If the product is already in the wishlist
  if (wishlist.includes(name)) {
    // Remove it from the wishlist
    wishlist = wishlist.filter(item => item !== name);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    heartIcon.textContent = '🤍'; // Empty heart
    alert(`${name} has been removed from your wishlist.`);
  } else {
    // Add it to the wishlist
    wishlist.push(name);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    heartIcon.textContent = '❤️'; // Filled heart
    alert(`${name} has been added to your wishlist.`);
  }
}

// Function to add to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product is already in the cart
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${name} has been added to your cart!`);
}

// Function to apply styles to buttons and images
function applyStyles() {
  // Style Add to Cart Buttons
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(button => {
    button.style.borderRadius = '20px'; // Curved border
    button.style.padding = '10px 20px'; // Some padding for the button
    button.style.fontSize = '14px'; // Font size for better readability
    button.style.transition = 'all 0.3s ease'; // Smooth transition on hover
    button.style.backgroundColor = '#28a745'; // Green color for add to cart
    button.style.border = 'none'; // Remove default border
    button.style.cursor = 'pointer'; // Pointer cursor to show it's clickable
    button.style.color= '#fff'; // white text color
    button.addEventListener('mouseover', function () {
      button.style.backgroundColor = '#218838'; // Darker green on hover
      button.style.color= '#fff'; // white text color
    });
    button.addEventListener('mouseout', function () {
      button.style.backgroundColor = '#28a745'; // Original green color
      button.style.color= '#fff'; // white text color
    });
  });

  // Style Heart Icons (Wishlist)
  const heartIcons = document.querySelectorAll('.heart-icon');
  heartIcons.forEach(icon => {
    icon.style.fontSize = '24px'; // Large icon size
    icon.style.cursor = 'pointer'; // Pointer cursor
  });
}

// Function to filter products by category
function filterByCategory(category) {
  let filteredProducts;
  if (category === 'all') {
    filteredProducts = products; // Show all products
  } else {
    filteredProducts = products.filter((product) => product.category === category); // Filter by selected category
  }
  displayProducts(filteredProducts); // Display filtered products
}

// Function to filter products by exact rating
function filterByRating(rating) {
  let filteredProducts;
  if (rating === 'all') {
    filteredProducts = products; // Show all products
  } else {
    filteredProducts = products.filter((product) => product.rating === parseFloat(rating)); // Show products with exact rating
  }
  displayProducts(filteredProducts); // Display filtered products
}

// Function to filter products by price range
function filterByPrice(maxPrice) {
  const filteredProducts = products.filter((product) => product.price <= maxPrice);
  displayProducts(filteredProducts);
}

// Function to sort products by price
function sortByPrice(order) {
  const sortedProducts = [...products]; // Create a copy to sort
  if (order === 'low-to-high') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (order === 'high-to-low') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }
  displayProducts(sortedProducts);
}
// Initialize the product display when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function () {
  // Add event listeners for rating and price range filters
  const ratingFilter = document.getElementById('rating-filter');
  ratingFilter.addEventListener('change', function () {
    const selectedRating = ratingFilter.value;
    filterByRating(selectedRating);
  });

  const priceRange = document.getElementById('price-range');
  priceRange.addEventListener('input', function () {
    const maxPrice = priceRange.value;
    updatePriceValue(maxPrice);
    filterByPrice(maxPrice);
  });

  const sortFilter = document.getElementById('sort-filter');
  sortFilter.addEventListener('change', function () {
    const sortOrder = sortFilter.value;
    sortByPrice(sortOrder);
  });

  displayProducts(products); // Display all products initially
});

// Function to update price value display
function updatePriceValue(value) {
  const priceValue = document.getElementById('price-value');
  priceValue.innerHTML = `$${value}`;
}

