const products = [
  { name: "Laptop", price: 60000, rating: 4.5, category: "Electronics" },
  { name: "Phone", price: 30000, rating: 4.2, category: "Electronics" },
  { name: "Headphones", price: 2000, rating: 4, category: "Electronics" },
  { name: "T-Shirt", price: 800, rating: 3.8, category: "Fashion" },
  { name: "Jeans", price: 1500, rating: 4.1, category: "Fashion" },
  { name: "Shoes", price: 2500, rating: 4.3, category: "Fashion" },
  { name: "Novel", price: 400, rating: 4.6, category: "Books" },
  { name: "Notebook", price: 100, rating: 4, category: "Books" },
  { name: "Cookbook", price: 700, rating: 4.4, category: "Books" },
  { name: "Lamp", price: 1200, rating: 4, category: "Home" },
  { name: "Chair", price: 3500, rating: 4.2, category: "Home" },
  { name: "Table", price: 7000, rating: 4.5, category: "Home" },
  { name: "Mixer", price: 3000, rating: 4.1, category: "Home" },
  { name: "Watch", price: 5000, rating: 4.3, category: "Fashion" },
  { name: "Tablet", price: 20000, rating: 4.4, category: "Electronics" },
  { name: "Keyboard", price: 1500, rating: 4, category: "Electronics" },
  { name: "Mouse", price: 700, rating: 4.1, category: "Electronics" },
  { name: "Shelf", price: 2500, rating: 4.2, category: "Home" },
  { name: "Pen Set", price: 300, rating: 3.9, category: "Books" },
  { name: "Jacket", price: 4000, rating: 4.5, category: "Fashion" }
];

let filteredProducts = [...products];

function displayProducts(list) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h4>${p.name}</h4>
        <p>Price: ₹${p.price}</p>
        <p>Rating: ${p.rating}</p>
        <p>Category: ${p.category}</p>
    </div>
    `;
  });
}
function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
filteredProducts = category === "all"
    ? [...products]
    : products.filter(p => p.category === category);
displayProducts(filteredProducts);
}
function sortProducts(){
  const option = document.getElementById("sortOption").value;
  if (option === "priceAsc") filteredProducts.sort((a,b)=>a.price-b.price);
  if (option === "priceDesc") filteredProducts.sort((a,b)=>b.price-a.price);
  if (option === "nameAsc") filteredProducts.sort((a,b)=>a.name.localeCompare(b.name));
  if (option === "nameDesc") filteredProducts.sort((a,b)=>b.name.localeCompare(a.name));
  if (option === "ratingAsc") filteredProducts.sort((a,b)=>a.rating-b.rating);
  if (option === "ratingDesc") filteredProducts.sort((a,b)=>b.rating-a.rating);
  displayProducts(filteredProducts);
}

displayProducts(filteredProducts);