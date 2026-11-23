
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menu-button");
const overlay = document.getElementById("overlay");
const logoutButton = document.getElementById("logout-button");

menuButton.addEventListener("click", function() {
    if (window.innerWidth <= 768) {
        // Open or close sidebar on mobile
        sidebar.classList.toggle("open");
        overlay.classList.toggle("visible");
    } else {
        // Hide or show sidebar on desktop
        sidebar.classList.toggle("closed");
        document.body.classList.toggle("sidebar-hidden");
    }
});

// Close sidebar when clicking outside it
overlay.addEventListener("click", function() {
    sidebar.classList.remove("open");
    overlay.classList.remove("visible");
});

// Log out and return to login page
logoutButton.addEventListener("click", function() {
    window.location.href = "index.html";
});

// Demo rewards button
const rewardsButton = document.querySelector(".rewards-button");

rewardsButton.addEventListener("click", function() {
    alert("Rewards feature will be available soon!");
});
