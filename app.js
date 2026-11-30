const toggleBtn = document.querySelector(".toggle-btn");
const sidebarOverlay = document.querySelector(".sidebar-overlay");
const sidebarClosBtn = document.querySelector(".close-btn");

toggleBtn.addEventListener("click", () => {
    console.log('hello');
    sidebarOverlay.classList.add("show");
});

sidebarClosBtn.addEventListener("click", () => {
    sidebarOverlay.classList.remove('show');
});

// console.log(toggleBtn);
// console.log(sidebarOverlay);
// console.log(sidebarClosBtn);

