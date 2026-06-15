const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");

const modal = document.getElementById("modal");

// hide modal when page loads
if (modal) {
    modal.style.display = "none";
}

// credentials
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

document.addEventListener("DOMContentLoaded", () => {
    initializeLoginModule();
    initializeNavigationModule();
});

function initializeLoginModule() {
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            validateLogin();
        });
    }
}

function initializeNavigationModule() {
    // Navigation initialization logic if needed
    console.log("Navigation module initialized");
}

function validateLogin() {
    if (!usernameInput || !passwordInput) return;

    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value.trim();

    if (enteredUsername === VALID_USERNAME && enteredPassword === VALID_PASSWORD) {
        window.location.href = "index.html";
    } else {
        passwordInput.value = "";
        showModal();
    }
}

function showModal() {
    if (modal) {
        modal.style.display = "block";
    }
}

window.dismissModal = function () {
    if (modal) {
        modal.style.display = "none";
    }
}


// Sidebar toggle logic
let sidebarOpen = false;
const sidebar = document.querySelector(".nav-sidebar");
const toggleBtn = document.querySelector(".btn-toggle-nav");

window.toggleNav = function () {
    if (!sidebar || !toggleBtn) return;

    const navlinks = sidebar.querySelectorAll("a");
    const sidebarUl = sidebar.querySelector("ul");

    sidebarOpen = !sidebarOpen;

    if (sidebarOpen) {
        sidebar.style.width = "272px";
        toggleBtn.style.transform = "rotate(90deg)";
        toggleBtn.style.transition = "transform 0.3s ease";
        if (sidebarUl) sidebarUl.style.visibility = "visible";
        if (navlinks) {
            navlinks.forEach(link => {
                link.style.opacity = "1";
                link.style.transition = "opacity 0.5s ease-in-out";
            });
        }
    } else {
        sidebar.style.width = "50px";
        toggleBtn.style.transform = "rotate(0deg)";
        toggleBtn.style.transition = "transform 0.3s ease";
        if (sidebarUl) sidebarUl.style.visibility = "hidden";
        if (navlinks) {
            navlinks.forEach(link => {
                link.style.opacity = "0";
                link.style.transition = "opacity 0.2s ease-in-out";
            });
        }
    }
};
