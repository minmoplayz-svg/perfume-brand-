// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Placeholder for cart functionality (expand with a library like localStorage)
let cart = [];
document.querySelectorAll('.product button').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Added to cart!'); // Replace with real logic
    });
});
