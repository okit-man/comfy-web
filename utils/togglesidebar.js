
import getElement from "./getElement.js";

const toggleBtn = getElement(".toggle-btn");
const sidebarOverlay = getElement(".sidebar-overlay");
const sidebarClosBtn = getElement(".close-btn");

 toggleBtn.addEventListener("click", () => {
  sidebarOverlay.classList.add("show");
});

sidebarClosBtn.addEventListener("click", () => {
  sidebarOverlay.classList.remove("show");
});

