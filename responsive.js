const menu = document.getElementById("menu");

function toggleMenu(){
  menu.classList.toggle("active");
}

// CLICK LOGO POPUP EFFECT
const logo = document.querySelector(".logo img");
const popup = document.querySelector(".logo-popup");
const overlay = document.querySelector(".logo-overlay");

logo.addEventListener("click", () => {
    popup.style.display = "block";
    overlay.style.display = "block";
});

overlay.addEventListener("click", () => {
    popup.style.display = "none";
    overlay.style.display = "none";
});

