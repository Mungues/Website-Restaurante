// ===== FUNCIONALIDADE DE PESQUISA =====
document.addEventListener('DOMContentLoaded', () => {
    // ... (Seu código existente de inicialização)
    
    const searchIcon = document.querySelector('.search-icon');
    const searchBar = document.getElementById('search-bar');
    const searchInput = document.getElementById('search-input');
    
    if (searchIcon && searchBar) {
        searchIcon.addEventListener('click', () => {
            // Alterna a classe 'active' para mostrar/esconder a barra
            searchBar.classList.toggle('active');
            
            // Foca no campo de input quando a barra é aberta
            if (searchBar.classList.contains('active')) {
                searchInput.focus();
            }
        });
    }
    
    // ... (Seu código existente de inicialização)
});

// ===== DADOS DO MENU =====
const menuData = [
    { id: 1, name: 'Grelhado de Carne', desc: 'Bife Grelhado com Legumes', price: 350, category: 'pratos', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762612557170_prato-de-carne-de-bife-grelhado-com-legumes-em-fundo-branco-foto-para-o-cardapio.jpg?alt=media&token=025b205b-cb7c-4ad0-b212-8f729abfbd97' },
    { id: 2, name: 'Frango à Peri-Peri', desc: 'Frango grelhado com molho picante', price: 450, category: 'pratos', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762614296030_baked-chicken-wings-asian-style-tomatoes-sauce-plate.jpg?alt=media&token=e78081c4-6e69-4ab0-a75f-2b9cba3d77f5' },
    { id: 3, name: 'Camarão Piri-Piri', desc: 'Camarões frescos do Índico', price: 550, category: 'pratos', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762610320017_deliciosos-frutos-mar-na-mesa.jpg?alt=media&token=92dd7ce9-e676-4c44-80fb-80e281db4781' },
    { id: 4, name: 'Peixe Grelhado', desc: 'Peixe fresco com limão e ervas', price: 480, category: 'pratos', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762610250978_salmao-grelhado-com-salada.jpg?alt=media&token=4cb00db1-99d8-4862-8b53-f65f2b287bca' },
    { id: 5, name: 'Arroz de Marisco', desc: 'Arroz com camarão, lula e peixe', price: 520, category: 'pratos', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762614530407_barbecued-red-pork-sauce-with-rice.jpg?alt=media&token=47550e22-fb97-4f7f-bee9-039b1a1b62fe' },
    { id: 6, name: 'Doce de Coco', desc: 'Sobremesa cremosa com coco', price: 150, category: 'sobremesas', image: 'https://firebasestorage.googleapis.com/v0/b/ivan-1ecea.appspot.com/o/imagens%2F1762612028680_deliciosos-biscoitos-de-chocolate-e-coco-com-coco.jpg?alt=media&token=9bef74c4-f2be-48cb-b6c8-7ec050d3d59e' },
    { id: 7, name: 'Água de Coco', desc: 'Bebida refrescante natural', price: 80, category: 'bebidas', image: 'https://images.unsplash.com/photo-1553530666-ba2a8e36cd12?w=500&h=400&fit=crop' },
    { id: 8, name: 'Vinho Tinto', desc: 'Vinho português selecionado', price: 200, category: 'bebidas', image: 'https://images.unsplash.com/photo-1510812431401-41d2cab2707d?w=500&h=400&fit=crop' }
];

let cart = [];
let currentFilter = 'todos';

// ===== RENDERIZAR MENU =====
function renderMenu(filter = 'todos' ) {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';
    
    const filtered = filter === 'todos' ? menuData : menuData.filter(item => item.category === filter);
    
    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-desc">${item.desc}</p>
                <div class="menu-price">MZN ${item.price}</div>
                <button class="menu-card-btn" onclick="addToCart(${item.id})">Adicionar</button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// ===== FILTROS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderMenu(currentFilter);
    });
});



// ===== ATUALIZAR CARRINHO =====
function updateCart() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Carrinho vazio</p>';
        cartTotal.textContent = 'MZN 0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-qty">Qtd: ${item.qty}</div>
            </div>
            <div class="cart-item-price">MZN ${item.price * item.qty}</div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.textContent = `MZN ${total}`;
}

// NO SEU ARQUIVO JAVASCRIPT (script.js)
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const header = document.getElementById('header'); // O elemento que contém a classe 'nav-open'

    if (menuToggle && header) {
        menuToggle.addEventListener('click', () => {
            // Alterna a classe 'nav-open' no header para abrir/fechar o menu
            header.classList.toggle('nav-open');
        });
    }
    
    // Opcional: Fechar o menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            header.classList.remove('nav-open');
        });
    });
});


// ===== CARRINHO MODAL =====
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeBtn = document.querySelector('.close-btn');

cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== ACTIVE NAV LINK =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== FORM HANDLERS =====
// ===== FORM HANDLERS (COM VALIDAÇÃO BÁSICA) =====
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Verifica se o formulário é válido (usa a validação 'required' do HTML)
    if (e.target.checkValidity()) {
        const formId = e.target.id;
        
        if (formId === 'reserva-form') {
            alert('Reserva realizada com sucesso! Entraremos em contacto brevemente. 🎉');
        } else if (formId === 'contacto-form') {
            alert('Mensagem enviada com sucesso! Agradecemos o seu contacto. 😊');
        }
        
        e.target.reset();
    } else {
        // Se a validação falhar, o navegador exibirá a mensagem de erro padrão
        alert('Por favor, preencha todos os campos obrigatórios.');
    }
}

document.getElementById('reserva-form').addEventListener('submit', handleFormSubmit);
document.getElementById('contacto-form').addEventListener('submit', handleFormSubmit);

// ===== INICIALIZAR =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
});

