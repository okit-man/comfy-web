import getElement from "./getElement.js";

const toggleCart = getElement(".toggle-cart");
const cartCloseBtn = getElement(".cart-close-btn");
const cartSidebarOverlay = getElement(".cart-sidebar-overlay");

toggleCart.addEventListener("click", () => {
  cartSidebarOverlay.classList.add("show");
});

cartCloseBtn.addEventListener("click", () => {
  cartSidebarOverlay.classList.remove("show");
});


// export const openCart = () => {
//   cartSidebarOverlay.classList.add("show");
// };