import { wishlist, removeFromWishlist } from "./wishlist.js";

function renderWishlistBody() {
  let html = ``;

  if (wishlist.length === 0) {
    html = `<p style="text-align: center; padding: 50px; font-size: 18px;">Your wishlist is empty</p>`;
  } else {
    wishlist.forEach((item, index) => {
      html += `
      <div class="wishlist-item">
          <img src="${item.image}" class="wishlist-item-image" />
          <div class="wishlist-item-description">
            <p class="item-title">${item.title}</p>
            <button class="remove-btn" data-index="${index}">Remove</button>
          </div>
      </div>
    `;
    });
  }

  let wishlistSection = document.querySelector(".wishlist-section");
  wishlistSection.innerHTML = html;

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.index;
      removeFromWishlist(wishlist[idx].title);
      renderWishlistBody();
    });
  });
}

renderWishlistBody();
