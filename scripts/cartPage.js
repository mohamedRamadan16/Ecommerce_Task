import {
  cart,
  calculateTotalAmount,
  decreaseQuantity,
  increaseQuantity,
} from "./cart.js";

function renderCartBody() {
  let html = ``;

  cart.forEach((item, index) => {
    html += `
    <div class="cart-item">
        <img src="${item.image}" class="cart-item-image" />
        <div class="cart-item-description">
          <p class="item-title">${item.title}</p>
          <p class="item-price">$${item.price}</p>
          <p><strong>Total:</strong> <span class="total-price">$${
            item.price * item.quantity
          }</span></p>
        </div>
        <div class="quantity-section">
          <button class="decrease-quantity" data-index=${index}>-</button>
          <span class="item-quantity">${item.quantity}</span>
          <button class="increase-quantity" data-index=${index}>+</button>
        </div>
    </div>
  `;
  });

  html += `
      <div class="total-amount-section">
        <p>Total Amount : <span class="total-amount">$${calculateTotalAmount()}</span></p>
      </div>
`;

  let cartSection = document.querySelector(".cart-section");
  cartSection.innerHTML = html;

  document.querySelectorAll(".decrease-quantity").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.index;
      decreaseQuantity(idx);
      renderCartBody();
    });
  });

  document.querySelectorAll(".increase-quantity").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.index;
      increaseQuantity(idx);
      renderCartBody();
    });
  });
}

renderCartBody();
