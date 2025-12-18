import { products } from "./data.js";
import { addToCart } from "./cart.js";
import { addToWishlist } from "./wishlist.js";

let productsContainer = document.querySelector(".products-container");

function renderProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach((product, index) => {
    let html = `
    <div class="product">
        <img
          class="product-img"
          src="${product.image}"
        />
        <p class="product-title">${product.title}</p>
        <p class="product-price">$${product.price}</p>
        <button class="add-to-cart" data-index=${index}>Add To Cart</button>
        <button class="whish-list-btn" data-index=${index}>
          <img src="./images/whish-list.jpg" class="whish-list-btn" />
        </button>
      </div>
  `;
    productsContainer.innerHTML += html;
  });

  let addToCartBtns = document.querySelectorAll(".add-to-cart");
  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      const product = products[index];
      addToCart({
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1,
      });

      alert("added to cart");
    });
  });

  let wishlistBtns = document.querySelectorAll(".whish-list-btn");
  wishlistBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      const product = products[index];
      addToWishlist({
        title: product.title,
        image: product.image,
      });

      alert("added to wishlist");
    });
  });
}

renderProducts(products);

let searchInput = document.querySelector(".input");
searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    renderProducts(products);
    return;
  }

  let filteredProducts = products.filter((p) => {
    return p.title.toLowerCase().includes(searchInput.value.toLowerCase());
  });
  renderProducts(filteredProducts);
});
