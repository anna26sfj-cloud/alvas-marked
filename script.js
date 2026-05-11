// Original array of products
const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" }
];

// 1. Under 200
const cheapProducts = products.filter(function(product) {
  return product.price < 200;
});

// Viser resultat
console.log("Cheap products:", cheapProducts);


// 2. Bare navn
const productNames = products.map(function(product) {
  return product.name;
});

// Viser produkt navn
console.log("Product names:", productNames);


// 3. Elektronikk navn
const electronicsNames = products
  .filter(function(product) {
    return product.category === "electronics";
  })
  .map(function(product) {
    return product.name;
  });

// Viser elektronikk
console.log("Electronics:", electronicsNames);


// 4. Noe dyrt?
const hasExpensiveProduct = products.some(function(product) {
  return product.price >= 1000;
});

// Viser true/false
console.log("Has expensive product:", hasExpensiveProduct);


// 5. Total pris
const totalPrice = products.reduce(function(sum, product) {
  return sum + product.price;
}, 0);

// Viser sum
console.log("Total price:", totalPrice);