// Header Scroll Effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Cart Logic (Simplified for now)
let cart = JSON.parse(localStorage.getItem('galeteria-cart')) || [];

function updateCartCount() {
    // We can add a badge to the header if needed
    console.log('Cart Items:', cart.length);
}

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const name = card.querySelector('h3').innerText;
        const price = card.querySelector('.price').innerText;

        const item = { name, price, quantity: 1 };
        cart.push(item);
        localStorage.setItem('galeteria-cart', JSON.stringify(cart));

        alert(`${name} adicionado ao carrinho!`);
        updateCartCount();
    });
});

updateCartCount();
// Smooth Scroll for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Offset for sticky header
                behavior: 'smooth'
            });
        }
    });
});
