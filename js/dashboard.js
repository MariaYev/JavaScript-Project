const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menu-button");
const overlay = document.getElementById("overlay");
const logoutButton = document.getElementById("logout-button");

menuButton.addEventListener("click", function() {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle("open");
        overlay.classList.toggle("visible");
    } else {
        sidebar.classList.toggle("closed");
        document.body.classList.toggle("sidebar-hidden");
    }
});

overlay.addEventListener("click", function() {
    sidebar.classList.remove("open");
    overlay.classList.remove("visible");
});

logoutButton.addEventListener("click", function() {
    window.location.href = "/pages/index.html";
});
