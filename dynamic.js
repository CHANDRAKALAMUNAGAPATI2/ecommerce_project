// Example product data (normally this would come from a backend database)
let products = [
  { id: 1, name: "Smartphone A", category: "smartphones", price: 499 },
  { id: 2, name: "Laptop B", category: "laptops", price: 899 },
  { id: 3, name: "Tablet C", category: "tablets", price: 299 },
  { id: 4, name: "Accessory D", category: "accessories", price: 49 }
];

// Display products based on category
function filterByCategory(category) {
  const filteredProducts = category === 'all' ? products : products.filter(product => product.category === category);
  renderProductList(filteredProducts);
}

// Render product list dynamically
function renderProductList(productArray) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = '';
  productArray.forEach(product => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    productCard.innerHTML = `
      <h4>${product.name}</h4>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price}</p>
    `;
    productList.appendChild(productCard);
  });
}

// Show admin panel
function showAdminPanel() {
  document.getElementById("admin-panel").style.display = "block";
}

// Add new product to the list
document.getElementById("add-product-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("product-name").value;
  const category = document.getElementById("product-category").value;
  const price = parseFloat(document.getElementById("product-price").value);
  const newProduct = { id: products.length + 1, name, category, price };
  products.push(newProduct);
  renderProductList(products);
});

// Initial render of all products
renderProductList(products);
