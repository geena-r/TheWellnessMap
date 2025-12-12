/*
12/11/2025
 */

// Select elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

// Toggle mobile navigation menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

