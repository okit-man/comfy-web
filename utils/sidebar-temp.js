
console.log("Toggle sidebar module loaded");
import getElement from "./getElement.js";

const toggleBtn = getElement(".toggle-btn");
const sidebarOverlay = getElement(".sidebar-overlay");
const sidebarClosBtn = getElement(".close-btn");

 toggleBtn.addEventListener("click", () => {
  console.log("Hamburger button clicked");
  sidebarOverlay.classList.add("show");
});

sidebarClosBtn.addEventListener("click", () => {
  console.log("Close button clicked");
  sidebarOverlay.classList.remove("show");
});

