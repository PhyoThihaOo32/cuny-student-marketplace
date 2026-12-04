/*
Student ID: 24492624
Name: Phyo T. Oo
File Name: cart.js
Date: Dec 04 2026
Description: Render the saved cart, update totals, remove items, and open the Thank You page.
*/

const cartItemEl = document.getElementById("cart-items");
const clearCartBtn = document.getElementById("clear-cart-btn");
const checkoutBtn = document.getElementById("checkout-btn");
const cartTotalEl = document.getElementById("cart-total");
const itemCountEl = document.getElementById("item-count");

// Render each used listing once, without quantity controls.
function showCart() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  let tRow = "";

  for (let i = 0; i < cartItems.length; i++) {
    const price = cartItems[i].price === 0
      ? "Free ($0.00)"
      : "$" + cartItems[i].price.toFixed(2);

    tRow += `
      <tr>
        <td>
          <div class="cart-product">
            <img src="${cartItems[i].image}" alt="${cartItems[i].name}" />
            <span>${cartItems[i].name}</span>
          </div>
        </td>
        <td class="cart-price">${price}</td>
        <td>
          <button type="button" class="remove-btn" data-id="${cartItems[i].id}"
            aria-label="Remove ${cartItems[i].name}">Remove</button>
        </td>
      </tr>
    `;
  }

  if (cartItems.length === 0) {
    tRow = `<tr><td colspan="3" class="empty-cart">
      <strong>Your cart is empty.</strong>
      <span>Visit the marketplace to find something useful.</span>
    </td></tr>`;
  }

  cartItemEl.innerHTML = tRow;
  calculateTotalItems();
  calculateTotalPrice();
  checkoutBtn.disabled = cartItems.length === 0;
  clearCartBtn.disabled = cartItems.length === 0;
}

// Remove only the selected item and render the remaining cart.
cartItemEl.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  const cartItemId = event.target.dataset.id;
  const storageItems = JSON.parse(localStorage.getItem("cart")) || [];
  const updatedItems = storageItems.filter((item) => item.id !== cartItemId);
  localStorage.setItem("cart", JSON.stringify(updatedItems));
  showCart();
});

// Empty only the cart; preserve other localStorage values.
clearCartBtn.addEventListener("click", () => {
  localStorage.setItem("cart", "[]");
  showCart();
});

// Complete this class project's checkout flow and open the Thank You page.
checkoutBtn.addEventListener("click", () => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartItems.length === 0) {
    showCart();
    return;
  }
  localStorage.setItem("cart", "[]");
  window.location.href = "thankyou.html";
});

function calculateTotalPrice() {
  let total = 0;
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.forEach((item) => {
    total += item.price;
  });
  cartTotalEl.textContent = total.toFixed(2);
}

function calculateTotalItems() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  itemCountEl.textContent = cartItems.length;
}

showCart();
window.addEventListener("pageshow", showCart);
window.addEventListener("storage", (event) => {
  if (event.key === "cart" || event.key === null) showCart();
});
