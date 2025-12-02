// ===================================
// GESTIÓN DEL CARRITO
// ===================================
const API_URL = window.location.origin + '/api';

let cart = [];
let storeConfig = {};

// Cargar carrito desde localStorage al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    loadStoreConfig();
    initCartUI();
    updateCartUI();
});

// ===================================
// CONFIGURACIÓN DE LA TIENDA
// ===================================
async function loadStoreConfig() {
    try {
        const response = await fetch(`${API_URL}/config`);
        const data = await response.json();
        
        if (data.success) {
            storeConfig = data.config;
        }
    } catch (error) {
        console.error('Error cargando configuración:', error);
    }
}

// ===================================
// CARGAR/GUARDAR CARRITO
// ===================================
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('zeta_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (error) {
            console.error('Error cargando carrito:', error);
            cart = [];
        }
    }
}

function saveCartToStorage() {
    localStorage.setItem('zeta_cart', JSON.stringify(cart));
}

// ===================================
// INICIALIZAR UI DEL CARRITO
// ===================================
function initCartUI() {
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = document.getElementById('cartClose');
    const overlay = document.getElementById('overlay');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            overlay.classList.add('active');
            updateCartUI();
        });
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
            const searchModal = document.getElementById('searchModal');
            if (searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            goToCheckout();
        });
    }
}

// ===================================
// AGREGAR AL CARRITO
// ===================================
async function addToCart(productId) {
    try {
        // Obtener información del producto
        const response = await fetch(`${API_URL}/products/${productId}`);
        const data = await response.json();
        
        if (!data.success) {
            alert('Error al agregar el producto');
            return;
        }
        
        const product = data.product;
        
        // Verificar si el producto ya está en el carrito
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.final_price,
                original_price: product.price,
                image: product.image_url,
                category: product.category,
                quantity: 1
            });
        }
        
        saveCartToStorage();
        updateCartUI();
        
        // Mostrar notificación
        showNotification('Producto agregado al carrito');
        
        // Abrir carrito automáticamente
        const cartSidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        if (cartSidebar && overlay) {
            cartSidebar.classList.add('active');
            overlay.classList.add('active');
        }
        
    } catch (error) {
        console.error('Error agregando al carrito:', error);
        alert('Error al agregar el producto al carrito');
    }
}

// ===================================
// ACTUALIZAR UI DEL CARRITO
// ===================================
function updateCartUI() {
    updateCartCount();
    updateCartItems();
    updateCartTotal();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function updateCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <p>Tu carrito está vacío</p>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image || '/static/images/placeholder.jpg'}" 
                     alt="${item.name}"
                     onerror="this.src='/static/images/placeholder.jpg'">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Eliminar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `).join('');
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    if (!cartTotal) return;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(subtotal);
}

// ===================================
// MODIFICAR CANTIDAD
// ===================================
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCartToStorage();
        updateCartUI();
    }
}

// ===================================
// ELIMINAR DEL CARRITO
// ===================================
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    showNotification('Producto eliminado del carrito');
}

// ===================================
// VACIAR CARRITO
// ===================================
function clearCart() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        cart = [];
        saveCartToStorage();
        updateCartUI();
        showNotification('Carrito vaciado');
    }
}

// ===================================
// IR AL CHECKOUT
// ===================================
function goToCheckout() {
    // Calcular totales
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = subtotal >= (storeConfig.free_shipping_threshold || 3000) ? 0 : (storeConfig.shipping_cost || 200);
    const total = subtotal + shippingCost;
    
    // Crear modal de checkout
    const checkoutHTML = `
        <div class="checkout-modal" id="checkoutModal">
            <div class="checkout-content">
                <button class="search-close" onclick="closeCheckout()">&times;</button>
                <h2 style="font-family: var(--font-primary); font-size: 2.5rem; letter-spacing: 2px; margin-bottom: 30px; text-align: center;">
                    FINALIZAR COMPRA
                </h2>
                
                <div style="background: var(--color-bg-light); padding: 30px; border-radius: 8px; margin-bottom: 30px;">
                    <h3 style="font-family: var(--font-secondary); margin-bottom: 20px;">Resumen del Pedido</h3>
                    ${cart.map(item => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid var(--color-border);">
                            <span>${item.name} x${item.quantity}</span>
                            <span style="color: var(--color-primary); font-weight: 700;">${formatPrice(item.price * item.quantity)}</span>
                        </div>
                    `).join('')}
                    <div style="display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 2px solid var(--color-border);">
                        <span>Subtotal:</span>
                        <span style="font-weight: 700;">${formatPrice(subtotal)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-top: 10px;">
                        <span>Envío:</span>
                        <span style="font-weight: 700; color: ${shippingCost === 0 ? 'var(--color-success)' : 'inherit'};">
                            ${shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}
                        </span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 2px solid var(--color-primary); font-size: 1.3rem;">
                        <span style="font-family: var(--font-secondary); font-weight: 700;">TOTAL:</span>
                        <span style="color: var(--color-primary); font-family: var(--font-secondary); font-weight: 700; font-size: 1.5rem;">${formatPrice(total)}</span>
                    </div>
                </div>
                
                <form id="checkoutForm" style="background: var(--color-bg-light); padding: 30px; border-radius: 8px;">
                    <h3 style="font-family: var(--font-secondary); margin-bottom: 20px;">Datos de Envío</h3>
                    
                    <input type="text" name="customer_name" placeholder="Nombre completo *" required 
                           style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                    
                    <input type="email" name="customer_email" placeholder="Email *" required 
                           style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                    
                    <input type="tel" name="customer_phone" placeholder="Teléfono *" required 
                           style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                    
                    <input type="text" name="shipping_address" placeholder="Dirección completa *" required 
                           style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                    
                    <input type="text" name="shipping_city" placeholder="Ciudad *" required 
                           style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                    
                    <select name="shipping_department" required 
                            style="width: 100%; padding: 15px; margin-bottom: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem;">
                        <option value="">Seleccionar Departamento *</option>
                        <option value="Montevideo">Montevideo</option>
                        <option value="Canelones">Canelones</option>
                        <option value="Maldonado">Maldonado</option>
                        <option value="Colonia">Colonia</option>
                        <option value="Salto">Salto</option>
                        <option value="Paysandú">Paysandú</option>
                        <option value="Rivera">Rivera</option>
                        <option value="Tacuarembó">Tacuarembó</option>
                        <option value="Artigas">Artigas</option>
                        <option value="Cerro Largo">Cerro Largo</option>
                        <option value="Durazno">Durazno</option>
                        <option value="Flores">Flores</option>
                        <option value="Florida">Florida</option>
                        <option value="Lavalleja">Lavalleja</option>
                        <option value="Río Negro">Río Negro</option>
                        <option value="Rocha">Rocha</option>
                        <option value="San José">San José</option>
                        <option value="Soriano">Soriano</option>
                        <option value="Treinta y Tres">Treinta y Tres</option>
                    </select>
                    
                    <h3 style="font-family: var(--font-secondary); margin: 25px 0 15px;">Método de Pago</h3>
                    
                    <div style="margin-bottom: 15px;">
                        <label style="display: flex; align-items: center; padding: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; cursor: pointer; margin-bottom: 10px;">
                            <input type="radio" name="payment_method" value="mercadopago" required style="margin-right: 10px;">
                            <span>MercadoPago (Tarjeta de crédito/débito)</span>
                        </label>
                        
                        <label style="display: flex; align-items: center; padding: 15px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; cursor: pointer;">
                            <input type="radio" name="payment_method" value="transferencia" required style="margin-right: 10px;">
                            <span>Transferencia Bancaria <span style="color: var(--color-success); font-weight: 700;">(10% OFF)</span></span>
                        </label>
                    </div>
                    
                    <textarea name="notes" placeholder="Notas adicionales (opcional)" rows="3"
                              style="width: 100%; padding: 15px; margin-bottom: 20px; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text); font-size: 1rem; resize: vertical;"></textarea>
                    
                    <button type="submit" class="btn btn-primary btn-block" style="margin-top: 20px;">
                        CONFIRMAR PEDIDO
                    </button>
                </form>
            </div>
        </div>
    `;
    
    // Agregar al DOM
    document.body.insertAdjacentHTML('beforeend', checkoutHTML);
    
    // Agregar estilos al modal
    const style = document.createElement('style');
    style.textContent = `
        .checkout-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            z-index: 4000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
        }
        .checkout-content {
            background: var(--color-bg-dark);
            padding: 40px;
            border-radius: 8px;
            max-width: 800px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        @media (max-width: 768px) {
            .checkout-content {
                padding: 20px;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Manejar envío del formulario
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);
}

// ===================================
// PROCESAR CHECKOUT
// ===================================
async function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        customer_name: formData.get('customer_name'),
        customer_email: formData.get('customer_email'),
        customer_phone: formData.get('customer_phone'),
        shipping_address: formData.get('shipping_address'),
        shipping_city: formData.get('shipping_city'),
        shipping_department: formData.get('shipping_department'),
        payment_method: formData.get('payment_method'),
        notes: formData.get('notes'),
        items: cart.map(item => ({
            product_id: item.id,
            quantity: item.quantity
        }))
    };
    
    try {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'PROCESANDO...';
        
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Limpiar carrito
            cart = [];
            saveCartToStorage();
            updateCartUI();
            
            // Mostrar confirmación
            showOrderConfirmation(data.order);
        } else {
            alert('Error al procesar el pedido: ' + (data.error || 'Error desconocido'));
            submitBtn.disabled = false;
            submitBtn.textContent = 'CONFIRMAR PEDIDO';
        }
    } catch (error) {
        console.error('Error procesando pedido:', error);
        alert('Error al procesar el pedido. Por favor, intenta nuevamente.');
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = 'CONFIRMAR PEDIDO';
    }
}

// ===================================
// MOSTRAR CONFIRMACIÓN
// ===================================
function showOrderConfirmation(order) {
    closeCheckout();
    
    const confirmationHTML = `
        <div class="checkout-modal" id="confirmationModal">
            <div class="checkout-content" style="text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 20px;">✅</div>
                <h2 style="font-family: var(--font-primary); font-size: 2.5rem; letter-spacing: 2px; margin-bottom: 20px; color: var(--color-success);">
                    ¡PEDIDO CONFIRMADO!
                </h2>
                <p style="font-size: 1.2rem; margin-bottom: 30px; color: var(--color-text-gray);">
                    Tu pedido ha sido recibido correctamente
                </p>
                <div style="background: var(--color-bg-light); padding: 30px; border-radius: 8px; margin-bottom: 30px;">
                    <p style="font-size: 0.9rem; color: var(--color-text-gray); margin-bottom: 10px;">Número de Pedido:</p>
                    <p style="font-family: var(--font-secondary); font-size: 1.8rem; color: var(--color-primary); font-weight: 700; letter-spacing: 2px;">
                        ${order.order_number}
                    </p>
                    <p style="margin-top: 20px; color: var(--color-text-gray);">
                        Total: <span style="color: var(--color-primary); font-weight: 700; font-size: 1.3rem;">${formatPrice(order.total_amount)}</span>
                    </p>
                </div>
                <p style="margin-bottom: 30px; line-height: 1.8;">
                    Te hemos enviado un email a <strong>${order.customer_email}</strong> con los detalles de tu pedido.<br>
                    Nos pondremos en contacto contigo pronto para coordinar el envío.
                </p>
                ${order.payment_method === 'transferencia' ? `
                    <div style="background: var(--color-bg-light); padding: 20px; border-radius: 8px; border: 2px solid var(--color-primary); margin-bottom: 20px;">
                        <h3 style="font-family: var(--font-secondary); margin-bottom: 15px; color: var(--color-primary);">
                            DATOS PARA TRANSFERENCIA
                        </h3>
                        <p style="margin-bottom: 10px;">Banco: BROU</p>
                        <p style="margin-bottom: 10px;">Cuenta: XXXX-XXXX-XX-XXXXXX</p>
                        <p style="margin-bottom: 10px;">Titular: ZETA SUPPLEMENTS</p>
                        <p style="color: var(--color-success); font-weight: 700; margin-top: 15px;">
                            ¡Recordá que tenés 10% de descuento!
                        </p>
                    </div>
                ` : ''}
                <button class="btn btn-primary" onclick="closeConfirmation()">ENTENDIDO</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', confirmationHTML);
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.remove();
    }
}

function closeConfirmation() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.remove();
    }
    
    // Cerrar carrito
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    if (cartSidebar && overlay) {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
}

// ===================================
// NOTIFICACIONES
// ===================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 140px;
        right: 20px;
        background: var(--color-primary);
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: var(--shadow-lg);
        z-index: 5000;
        font-family: var(--font-secondary);
        font-weight: 600;
        letter-spacing: 1px;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===================================
// UTILIDADES
// ===================================
function formatPrice(price) {
    return `$${Math.round(price).toLocaleString('es-UY')}`;
}
