var menuButton = document.getElementById("menu-button");
var siteNav = document.getElementById("site-nav");

menuButton.addEventListener("click", function () {
  var isOpen = siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
