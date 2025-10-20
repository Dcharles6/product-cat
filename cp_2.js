// Fetch using .then()
function fetchProductsThen() {
  fetch("https://www.course-api.com/javascript-store-products")
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((products) => {
      console.log("Products fetched with .then():");
      products.slice(0, 5).forEach((item) => {
        console.log(item.fields.name);
      });
    })
    .catch((error) => handleError(error));
}

// Fetch using async/await
async function fetchProductsAsync() {
  try {
    const response = await fetch("https://www.course-api.com/javascript-store-products");
    if (!response.ok) throw new Error("Failed to fetch products");
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

// Display products
function displayProducts(products) {
  const container = document.getElementById("product-container");
  container.innerHTML = ""; // clear old content

  products.slice(0, 5).forEach((product) => {
    const { name, price, image } = product.fields;
    const imageUrl = image[0].url;

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${imageUrl}" alt="${name}" />
      <h3>${name}</h3>
      <p>$${(price / 100).toFixed(2)}</p>
    `;

    container.appendChild(card);
  });
}

// Handle errors
function handleError(error) {
  console.error(`An error occurred: ${error.message}`);
}

// Call both functions
fetchProductsThen();
fetchProductsAsync();
