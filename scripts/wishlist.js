export let wishlist = loadWishlistFromStorage() || [];

function saveWishlistToStorage() {
  localStorage.removeItem("wishlist");
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function loadWishlistFromStorage() {
  return JSON.parse(localStorage.getItem("wishlist"));
}

export function addToWishlist(item) {
  let existing = wishlist.find((obj) => item.title === obj.title);
  if (!existing) {
    wishlist.push(item);
    saveWishlistToStorage();
  }
}

export function removeFromWishlist(title) {
  wishlist = wishlist.filter((item) => item.title !== title);
  saveWishlistToStorage();
}
