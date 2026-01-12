// Initialize Animations
AOS.init({
    duration: 1000,
    once: true
});

// Cart Counter Interaction
let cartItems = 0;
const cartBadge = document.querySelector('.badge-count');

document.querySelectorAll('.add-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
        cartItems++;
        cartBadge.innerText = cartItems;
        
        // Simple feedback
        button.innerText = 'Added!';
        button.style.backgroundColor = '#FFD700';
        button.style.color = 'black';
        
        setTimeout(() => {
            button.innerText = 'Add to Cart';
            button.style.backgroundColor = 'transparent';
            button.style.color = '#FFD700';
        }, 1500);
    });
});