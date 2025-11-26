// NO SEU ARQUIVO JAVASCRIPT (script.js) - VERSÃO FINAL E CORRIGIDA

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
function renderMenu(filter = 'todos'  ) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return; // Proteção
    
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

// ===== ATUALIZAR CARRINHO (MANTIDO) =====
function updateCart() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartCount || !cartItems || !cartTotal) return; // Proteção
    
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

// ===================================================
// ===== FORM HANDLERS (COM LOADING E MENSAGEM NA PÁGINA) =====
// ===================================================
function handleFormSubmit(e) {
    e.preventDefault(); // IMPEDE O ENVIO PADRÃO DO FORMULÁRIO

    const form = e.target;
    const formId = form.id;
    const messageElement = document.getElementById(formId.replace('-form', '-message'));
    const submitButton = form.querySelector('button[type="submit"]');

    // 1. Oculta qualquer mensagem anterior
    if (messageElement) {
        messageElement.classList.remove('show');
    }

    // 2. Verifica se todos os campos obrigatórios foram preenchidos
    if (!form.checkValidity()) {
        return;
    }

    // 3. Inicia o estado de carregamento no botão
    if (submitButton) {
        submitButton.classList.add('loading');
    }

    // 4. Simula o processamento do servidor com um atraso de 2 segundos (2000ms)
    setTimeout(() => {
        let successMessage = '';

        if (formId === 'reserva-form') {
            successMessage = 'Reserva realizada com sucesso! Entraremos em contacto brevemente. 🎉';
        } else if (formId === 'contacto-form') {
            successMessage = 'Mensagem enviada com sucesso! Agradecemos o seu contacto. 😊';
        }

        // 5. Exibe a mensagem de sucesso na página
        if (messageElement) {
            messageElement.innerHTML = successMessage;
            messageElement.classList.add('show');
        }

        // 6. Limpa o formulário
        form.reset();

        // 7. Remove o estado de carregamento do botão
        if (submitButton) {
            submitButton.classList.remove('loading');
        }

        // 8. Opcional: Esconde a mensagem após 5 segundos
        setTimeout(() => {
            if (messageElement) {
                messageElement.classList.remove('show');
            }
        }, 5000);

    }, 2000); // Atraso de 2 segundos para o loading realista
}


// ===================================================
// ===== INICIALIZAÇÃO E ADIÇÃO DE LISTENERS (FINAL E CONSOLIDADO) =====
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
    // ===== FUNCIONALIDADE DE PESQUISA (MANTIDO) =====
    const searchIcon = document.querySelector('.search-icon');
    const searchBar = document.getElementById('search-bar');
    const searchInput = document.getElementById('search-input');
    
    if (searchIcon && searchBar && searchInput) {
        searchIcon.addEventListener('click', () => {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                searchInput.focus();
            }
        });
    }

    // ===== MENU TOGGLE (MANTIDO) =====
    const menuToggle = document.getElementById('menu-toggle');
    const header = document.getElementById('header');
    if (menuToggle && header) {
        menuToggle.addEventListener('click', () => {
            header.classList.toggle('nav-open');
        });
    }
    
    // Opcional: Fechar o menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (header) header.classList.remove('nav-open');
        });
    });

    // ===== FILTROS (MANTIDO) =====
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMenu(currentFilter);
        });
    });

    // ===== CARRINHO MODAL (MANTIDO) =====
    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeBtn = document.querySelector('.close-btn');
    
    if (cartIcon && cartModal && closeBtn) {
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
    }

    // ===== ADIÇÃO DE LISTENERS AOS FORMULÁRIOS (CORRIGIDO) =====
    const reservaForm = document.getElementById('reserva-form');
    const contactoForm = document.getElementById('contacto-form');

    if (reservaForm) {
        reservaForm.addEventListener('submit', handleFormSubmit);
    }
    if (contactoForm) {
        contactoForm.addEventListener('submit', handleFormSubmit);
    }
    
    // ===== INICIALIZAÇÃO FINAL =====
    renderMenu();
});

// O código de HEADER SCROLL EFFECT e ACTIVE NAV LINK (linhas 147-176 do seu original)
// não precisa estar dentro do DOMContentLoaded, mas se estiver, deve ser movido para
// dentro do bloco acima para evitar duplicação. Mantenha-o onde estava se for o caso.
// Se você o moveu para dentro do bloco acima, remova-o de fora.
/// =================================================================
// ===== ATIVADOR DE ANIMAÇÃO REPETÍVEL (AO SUBIR E DESCER) =====
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.animate-on-load');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Se o elemento está visível na tela...
            if (entry.isIntersecting) {
                // ...adiciona a classe para animar a entrada.
                entry.target.classList.add('is-visible');
            } else {
                // Se o elemento SAIU da tela...
                // ...remove a classe para "resetar" a animação para a próxima vez.
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.15 // Ação é disparada quando 15% do elemento está visível
    });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});
