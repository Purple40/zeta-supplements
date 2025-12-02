// ===================================
// GESTIÓN DE PRODUCTOS
// ===================================
const API_URL = window.location.origin + '/api';

let allProducts = [];
let filteredProducts = [];

// Cargar productos al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    loadAllProducts();
    initFilters();
});

// ===================================
// CARGAR PRODUCTOS DESTACADOS
// ===================================
async function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    try {
        const response = await fetch(`${API_URL}/products?featured=true`);
        const data = await response.json();
        
        if (data.success && data.products.length > 0) {
            container.innerHTML = data.products.map(product => createProductCard(product)).join('');
            
            // Animar productos
            animateProducts(container);
        } else {
            container.innerHTML = '<div class="cart-empty"><p>No hay productos destacados disponibles</p></div>';
        }
    } catch (error) {
        console.error('Error cargando productos destacados:', error);
        container.innerHTML = '<div class="cart-empty"><p>Error al cargar productos</p></div>';
    }
}

// ===================================
// CARGAR TODOS LOS PRODUCTOS
// ===================================
async function loadAllProducts() {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();
        
        if (data.success) {
            allProducts = data.products;
            filteredProducts = [...allProducts];
            displayProducts(filteredProducts);
        } else {
            container.innerHTML = '<div class="cart-empty"><p>No hay productos disponibles</p></div>';
        }
    } catch (error) {
        console.error('Error cargando productos:', error);
        container.innerHTML = '<div class="cart-empty"><p>Error al cargar productos</p></div>';
    }
}

// ===================================
// MOSTRAR PRODUCTOS
// ===================================
function displayProducts(products) {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<div class="cart-empty"><p>No se encontraron productos</p></div>';
        return;
    }
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Animar productos
    animateProducts(container);
}

// ===================================
// FILTROS
// ===================================
function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
    
    // Filtro desde URL (para categorías)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('cat');
    if (categoryParam && categoryFilter) {
        categoryFilter.value = categoryParam;
        applyFilters();
    }
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    let products = [...allProducts];
    
    // Filtrar por categoría
    if (categoryFilter && categoryFilter.value) {
        products = products.filter(p => p.category === categoryFilter.value);
    }
    
    // Ordenar
    if (sortFilter) {
        switch (sortFilter.value) {
            case 'price-asc':
                products.sort((a, b) => a.final_price - b.final_price);
                break;
            case 'price-desc':
                products.sort((a, b) => b.final_price - a.final_price);
                break;
            case 'name':
                products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'featured':
            default:
                products.sort((a, b) => {
                    if (a.is_featured && !b.is_featured) return -1;
                    if (!a.is_featured && b.is_featured) return 1;
                    return 0;
                });
                break;
        }
    }
    
    filteredProducts = products;
    displayProducts(filteredProducts);
}

// ===================================
// ANIMACIONES
// ===================================
function animateProducts(container) {
    const cards = container.querySelectorAll('.product-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// ===================================
// CARGAR PRODUCTOS POR CATEGORÍA
// ===================================
async function loadProductsByCategory(category) {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    try {
        container.innerHTML = '<div class="loading"><div class="loading-spinner"></div><p>Cargando productos...</p></div>';
        
        const response = await fetch(`${API_URL}/products?category=${category}`);
        const data = await response.json();
        
        if (data.success && data.products.length > 0) {
            container.innerHTML = data.products.map(product => createProductCard(product)).join('');
            animateProducts(container);
        } else {
            container.innerHTML = '<div class="cart-empty"><p>No hay productos en esta categoría</p></div>';
        }
    } catch (error) {
        console.error('Error cargando productos por categoría:', error);
        container.innerHTML = '<div class="cart-empty"><p>Error al cargar productos</p></div>';
    }
}

// ===================================
// NAVEGACIÓN POR HASH
// ===================================
window.addEventListener('hashchange', handleHashChange);
window.addEventListener('load', handleHashChange);

function handleHashChange() {
    const hash = window.location.hash;
    
    if (hash.includes('?cat=')) {
        const category = hash.split('?cat=')[1];
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = category;
            applyFilters();
        }
    }
}
