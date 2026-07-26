// A simple script to confirm your JS is successfully linked
console.log("Welcome to Aman Chaurasiya's Portfolio!");

// You can add interactive elements here in the future
// For example: Active link highlighting on scroll

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    
    // Simple active class toggler for navigation (optional enhancement)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.style.opacity = '0.5');
            this.style.opacity = '1';
            this.style.color = 'var(--accent)';
        });
    });
});