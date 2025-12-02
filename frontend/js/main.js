// ===================================
// CONFIGURACIÓN Y VARIABLES GLOBALES
// ===================================
const API_URL = window.location.origin + '/api';

// ===================================
// NAVEGACIÓN Y MENÚ MÓVIL
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSearch();
    initSmoothScroll();
    initHeaderScroll();
});

function initNavigation() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const overlay = document.getElementById('overlay');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Cerrar menú al hacer click en overlay
    if (overlay) {
        overlay.addEventListener('click', () => {
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Cerrar menú al hacer click en un link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Marcar link activo según scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// BÚSQUEDA
// ===================================
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const overlay = document.getElementById('overlay');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchModal.classList.add('active');
            overlay.classList.add('active');
            searchInput.focus();
        });
    }
    
    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchModal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Búsqueda en tiempo real
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();
            
            if (query.length < 2) {
                searchResults.innerHTML = '';
                return;
            }
            
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        });
    }
}

async function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    
    try {
        searchResults.innerHTML = '<div class="loading"><div class="loading-spinner"></div><p>Buscando...</p></div>';
        
        const response = await fetch(`${API_URL}/products?search=${encodeURIComponent(query)}`);
        const data = await response.json();
        
        if (data.success && data.products.length > 0) {
            searchResults.innerHTML = `
                <div class="products-grid">
                    ${data.products.map(product => createProductCard(product)).join('')}
                </div>
            `;
        } else {
            searchResults.innerHTML = `
                <div class="cart-empty">
                    <p>No se encontraron productos para "${query}"</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error en búsqueda:', error);
        searchResults.innerHTML = `
            <div class="cart-empty">
                <p>Error al buscar productos</p>
            </div>
        `;
    }
}

// ===================================
// SCROLL SUAVE
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 120;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// HEADER SCROLL EFFECT
// ===================================
function initHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.8)';
        } else {
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.6)';
        }
        
        lastScroll = currentScroll;
    });
}

// ===================================
// UTILIDADES
// ===================================
function formatPrice(price) {
    return `$${Math.round(price).toLocaleString('es-UY')}`;
}

function createProductCard(product) {
    const hasDiscount = product.discount_percentage > 0;
    const categoryNames = {
        'proteinas': 'Proteínas',
        'pre_entreno': 'Pre-Entreno',
        'creatina': 'Creatina',
        'aminoacidos': 'Aminoácidos',
        'ropa': 'Ropa',
        'implementos': 'Implementos'
    };
    
    // Placeholder temporal de internet
    const placeholderUrl = 'https://via.placeholder.com/800x800/1a1a1a/dc2626?text=ZETA+SUPPLEMENTS';
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                ${hasDiscount ? `<div class="product-badge">-${product.discount_percentage}%</div>` : ''}
                <img src="${product.image_url || placeholderUrl}" 
                     alt="${product.name}"
                     onerror="this.src='${placeholderUrl}'">
            </div>
            <div class="product-info">
                <div class="product-category">${categoryNames[product.category] || product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description || ''}</p>
                <div class="product-price">
                    <span class="price-current">${formatPrice(product.final_price)}</span>
                    ${hasDiscount ? `<span class="price-original">${formatPrice(product.price)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        AGREGAR AL CARRITO
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ===================================
// FORMULARIO DE CONTACTO
// ===================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Aquí podrías enviar el formulario a un endpoint
        console.log('Formulario de contacto:', data);
        
        // Mostrar mensaje de éxito
        alert('¡Gracias por tu mensaje! Te responderemos pronto.');
        contactForm.reset();
    });
}

// ===================================
// ANIMACIONES AL SCROLL
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.querySelectorAll('.product-card, .category-card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
