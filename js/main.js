// Header Scroll Effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile navigation toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const open = mainNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(open));
    });
}

// Open / closed status (Seg-Sex 11-15 e 18-22, Sab-Dom 11-23)
(function updateStatus() {
    const text = document.getElementById('status-text');
    const dot = document.getElementById('status-dot');
    if (!text) return;
    const now = new Date();
    const day = now.getDay(); // 0 = domingo
    const h = now.getHours() + now.getMinutes() / 60;
    const weekend = day === 0 || day === 6;
    const open = weekend ? (h >= 11 && h < 23) : ((h >= 11 && h < 15) || (h >= 18 && h < 22));
    if (open) {
        text.textContent = 'Aberto agora';
        dot.classList.remove('closed');
    } else {
        text.textContent = 'Fechado no momento · veja os horários no rodapé';
        dot.classList.add('closed');
    }
})();

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Toast
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// Cart Logic
let cart = JSON.parse(localStorage.getItem('galeteria-cart')) || [];

function parsePrice(text) {
    return parseFloat(String(text).replace(/[^\d,]/g, '').replace(',', '.')) || 0;
}

function formatPrice(value) {
    return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const total = cart.reduce((sum, item) => sum + parsePrice(item.price) * (item.quantity || 1), 0);

    ['cart-btn-count', 'float-cart-count'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = count;
    });
    document.querySelectorAll('.js-cart-count').forEach(el => {
        el.textContent = count;
        el.style.display = count ? '' : 'none';
    });

    const floatTotal = document.getElementById('float-cart-total');
    if (floatTotal) floatTotal.textContent = formatPrice(total);
    const floatCart = document.getElementById('cart-float');
    if (floatCart) floatCart.classList.toggle('has-items', count > 0);

    const lines = document.getElementById('order-lines');
    if (lines) {
        lines.innerHTML = '';
        if (!cart.length) {
            const empty = document.createElement('p');
            empty.className = 'order-empty';
            empty.textContent = 'Seu carrinho está vazio. Adicione itens do cardápio.';
            lines.appendChild(empty);
        }
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'order-line';
            const name = document.createElement('span');
            name.textContent = `${item.quantity || 1}× ${item.name}`;
            const price = document.createElement('strong');
            price.textContent = formatPrice(parsePrice(item.price) * (item.quantity || 1));
            row.append(name, price);
            lines.appendChild(row);
        });
    }
    const orderTotal = document.getElementById('order-total');
    if (orderTotal) orderTotal.textContent = formatPrice(total);
}

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        const name = (card.querySelector('h3') || card.querySelector('h4')).childNodes[0].textContent.trim();
        const price = (card.querySelector('.price') || card.querySelector('.price-sm')).innerText;

        const existing = cart.find(i => i.name === name);
        if (existing) {
            existing.quantity = (existing.quantity || 1) + 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }
        localStorage.setItem('galeteria-cart', JSON.stringify(cart));

        showToast(`${name} adicionado ao carrinho`);
        updateCartCount();
    });
});

updateCartCount();

// Menu search + category tabs
const searchInput = document.getElementById('menu-search');
if (searchInput) {
    searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        let visible = 0;
        document.querySelectorAll('.menu-section').forEach(section => {
            let sectionVisible = 0;
            section.querySelectorAll('.item-card').forEach(card => {
                const match = card.innerText.toLowerCase().includes(q);
                card.style.display = match ? '' : 'none';
                if (match) sectionVisible++;
            });
            section.style.display = sectionVisible ? '' : 'none';
            visible += sectionVisible;
        });
        document.getElementById('no-results').style.display = visible ? 'none' : 'block';
    });
}

const tabs = document.querySelectorAll('.menu-tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Smooth Scroll for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.length < 2) return;
        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const top = targetElement.getBoundingClientRect().top + window.scrollY - 170;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});
