export let cart = loadCartFromStorage() || [];

function saveCartToStorage() {
  localStorage.removeItem("cart");
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCartFromStorage() {
  return JSON.parse(localStorage.getItem("cart"));
}

export function addToCart(cartObj) {
  let obj = cart.find((obj) => cartObj.title === obj.title);
  if (obj) {
    obj.quantity += cartObj.quantity;
  } else {
    cart.push(cartObj);
  }
  saveCartToStorage();
}

export function removeFromCart(title) {
  cart = cart.filter((item) => item.title !== title);
  saveCartToStorage();
}

export function increaseQuantity(index) {
  cart[index].quantity++;
  saveCartToStorage();
}

export function decreaseQuantity(index) {
  if (cart[index].quantity <= 1) {
    removeFromCart(cart[index].title);
    return;
  }
  cart[index].quantity--;
  saveCartToStorage();
}

export function calculateTotalAmount() {
  let sum = 0;
  cart.forEach((obj) => {
    sum += obj.price * obj.quantity;
  });
  return sum.toFixed(2);
}
