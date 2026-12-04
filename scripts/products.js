/*
Student ID: 24492624
Name: Phyo T. Oo
File Name: products.js
Date: Dec 04 2026
Description: Render each product category from its array of objects,
             Add item to the cart, save in the local storage, toggle display
*/

const productContainer = document.querySelector(".product-container");
let currentProducts = []; // get all product the products of the currently opened page

// Display textbook cards; reset the output on every call.
function showTextBooks() {
  currentProducts = textbooks;
  let textbookHTML = "";

  for (let i = 0; i < textbooks.length; i++) {
    textbookHTML += `
    <article class="product">
      <img src="${textbooks[i].image}" alt="${textbooks[i].alt}">

      <h2>${textbooks[i].name}</h2>
      <p>Product ID: ${textbooks[i].id}</p>
      <p>${textbooks[i].description}</p>
      <p class="price">
        ${
          textbooks[i].price === 0
            ? "Free ($0.00)"
            : "$" + textbooks[i].price.toFixed(2)
        }
      </p>

      <button type="button" data-id="${textbooks[i].id}">Add to Cart</button>
    </article>
  `;
  }

  productContainer.innerHTML = textbookHTML;
  // after rendering, update the current item card and button state
  updateCartButtons();
}

// Display the furniture cards from their data array.
function showFurnitures() {
  currentProducts = furnitures;
  let furnitureHTML = "";

  for (let i = 0; i < furnitures.length; i++) {
    furnitureHTML += `
    <article class="product">
      <img src="${furnitures[i].image}" alt="${furnitures[i].alt}">

      <h2>${furnitures[i].name}</h2>
      <p>Product ID: ${furnitures[i].id}</p>
      <p>${furnitures[i].description}</p>
      <p class="price">
        ${
          furnitures[i].price === 0
            ? "Free ($0.00)"
            : "$" + furnitures[i].price.toFixed(2)
        }
      </p>

      <button type="button" data-id="${furnitures[i].id}">Add to Cart</button>
    </article>
  `;
  }

  productContainer.innerHTML = furnitureHTML;
  updateCartButtons();
}

// Display the accessories cards from their data array.
function showAccessories() {
  currentProducts = accessories;
  let accessoriesHTML = "";

  for (let i = 0; i < accessories.length; i++) {
    accessoriesHTML += `
    <article class="product">
      <img src="${accessories[i].image}" alt="${accessories[i].alt}">

      <h2>${accessories[i].name}</h2>
      <p>Product ID: ${accessories[i].id}</p>
      <p>${accessories[i].description}</p>
      <p class="price">
        ${
          accessories[i].price === 0
            ? "Free ($0.00)"
            : (accessories[i].pricePrefix || "") +
              "$" +
              accessories[i].price.toFixed(2)
        }
      </p>

      <button type="button" data-id="${accessories[i].id}">Add to Cart</button>
    </article>
  `;
  }

  productContainer.innerHTML = accessoriesHTML;
  updateCartButtons();
}

// Display the miscellaneous cards from their data array.
function showMiscellaneous() {
  currentProducts = miscellaneous;
  let miscellaneousHTML = "";

  for (let i = 0; i < miscellaneous.length; i++) {
    miscellaneousHTML += `
    <article class="product">
      <img src="${miscellaneous[i].image}" alt="${miscellaneous[i].alt}">

      <h2>${miscellaneous[i].name}</h2>
      <p>Product ID: ${miscellaneous[i].id}</p>
      <p>${miscellaneous[i].description}</p>
      <p class="price">
        ${
          miscellaneous[i].price === 0
            ? "Free ($0.00)"
            : "$" + miscellaneous[i].price.toFixed(2)
        }
      </p>

      <button type="button" data-id="${miscellaneous[i].id}">Add to Cart</button>
    </article>
  `;
  }

  productContainer.innerHTML = miscellaneousHTML;
  updateCartButtons();
}

// event delegation
// after clicking the button text will be - Item Added with fadded css effect
// product ID, name, image, and price will be store on local storage
productContainer.addEventListener("click", (event) => {
  //   console.log(event.target.tagName);
  if (event.target.tagName === "BUTTON") {
    const button = event.target;
    const productCard = button.closest(".product");
    const productId = button.dataset.id; // get the id of the clicked product

    // find the product data using id
    const product = currentProducts.find((item) => item.id === productId);

    // return if product not found
    if (!product) return;

    // Check the saved cart to decide whether to add or remove this item.
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemIndex = cart.findIndex((item) => item.id === productId); // -1 means this product is not in the cart
    const isAdded = itemIndex === -1; // boolean

    // if the product is not in the cart
    if (isAdded) {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
      });
    } else {
      // if the item is already there, we will remove it
      cart.splice(itemIndex, 1);
    }

    // Save either change, then match the button and card to the saved state.
    localStorage.setItem("cart", JSON.stringify(cart));
    button.classList.toggle("added", isAdded); // toggle: if isAdded -> true, add style, if false, remove style
    productCard.classList.toggle("added", isAdded);
    button.textContent = isAdded ? "Item Added" : "Add to Cart";
  }
});

// after refreshing or switching pages - the items cards and button state need to be consistance
function updateCartButtons() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const buttons = productContainer.querySelectorAll("button");

  buttons.forEach((button) => {
    const productId = button.dataset.id;
    // check if the item is added to cart or not
    const isAdded = cart.find((item) => item.id === productId);

    button.classList.toggle("added", isAdded);
    button.closest(".product").classList.toggle("added", isAdded);

    button.textContent = isAdded ? "Item Added" : "Add to Cart";
  });
}

// Whenever this page is shown, run updateCartButtons()
window.addEventListener("pageshow", updateCartButtons);

// Update an open product page when the cart changes in another tab.
window.addEventListener("storage", (event) => {
  if (event.key === "cart" || event.key === null) updateCartButtons();
});
