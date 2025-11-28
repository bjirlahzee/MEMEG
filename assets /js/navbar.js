// File: assets/js/navbar.js

let isMobileMenuOpen = false;

/**
 * Inisiasi Event Listener Navbar.
 */
function initNavbar() {
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);
}

/**
 * Toggle menu mobile (Hamburger).
 */
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    isMobileMenuOpen = !isMobileMenuOpen;
    if (isMobileMenuOpen) {
        menu.classList.remove('hidden');
    } else {
        menu.classList.add('hidden');
    }
}