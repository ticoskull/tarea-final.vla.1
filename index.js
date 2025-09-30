// Parallax animado con requestAnimationFrame
let lastScrollY = 0;
function parallaxScroll() {
    const parallax = document.querySelector('.parallax');
    if (parallax) {
        let targetY = window.scrollY * 0.5;
        // Animación suave
        lastScrollY += (targetY - lastScrollY) * 0.1;
        parallax.style.backgroundPosition = `center ${lastScrollY}px`;
    }
    requestAnimationFrame(parallaxScroll);
}
parallaxScroll();

// Shopping Cart functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartDisplay();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.saveCart();
        this.updateCartDisplay();
        this.showNotification(`${product.name} agregado al carrito`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartDisplay() {
        const cartBadge = document.getElementById('cart-badge');
        const itemCount = this.getItemCount();
        if (cartBadge) {
            cartBadge.textContent = itemCount;
            cartBadge.style.display = itemCount > 0 ? 'inline' : 'none';
        }
        this.updateCartModal();
    }

    updateCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (this.items.length === 0) {
            cartItems.innerHTML = '<p class="text-center text-muted">Tu carrito está vacío</p>';
            cartTotal.textContent = '0.00';
            return;
        }
        
        let itemsHTML = '';
        this.items.forEach(item => {
            itemsHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h6>${item.name}</h6>
                        <p class="text-muted mb-0">$${item.price.toFixed(2)} c/u</p>
                    </div>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="cart.updateQuantity(${item.id}, parseInt(this.value))">
                            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn btn-sm btn-outline-danger" onclick="cart.removeItem(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        });
        
        cartItems.innerHTML = itemsHTML;
        cartTotal.textContent = this.getTotal().toFixed(2);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }
}

// Initialize shopping cart
const cart = new ShoppingCart();

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contacto form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                nombre: document.getElementById('nombre').value,
                correo: document.getElementById('correo').value,
                mensaje: document.getElementById('mensaje').value
            };
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Show success message
                showFormSuccess();
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Add product interaction
    addProductInteractions();
    
    // Initialize search functionality
    initializeSearch();
    
    // Initialize filter functionality
    initializeFilters();
    
    // Initialize newsletter
    initializeNewsletter();
    
    // Initialize checkout
    initializeCheckout();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

function showFormSuccess() {
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success mt-3';
    successDiv.innerHTML = '<strong>¡Mensaje enviado!</strong> Nos pondremos en contacto contigo pronto.';
    
    const contactSection = document.getElementById('contacto');
    contactSection.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

function addProductInteractions() {
    // Sample products data
    const products = [
        { id: 1, name: 'Laptop Gaming', price: 899.99, category: 'electronica' },
        { id: 2, name: 'Smartphone Pro', price: 699.99, category: 'electronica' },
        { id: 3, name: 'Collar Elegante', price: 149.99, category: 'joyeria' },
        { id: 4, name: 'Anillo de Oro', price: 299.99, category: 'joyeria' },
        { id: 5, name: 'Camisa Formal', price: 79.99, category: 'ropa-hombre' },
        { id: 6, name: 'Vestido Elegante', price: 129.99, category: 'ropa-mujer' }
    ];
    
    // Add click handlers to product cards
    document.querySelectorAll('.card').forEach((card, index) => {
        if (index < products.length) {
            const product = products[index];
            
            // Add "Add to Cart" button
            const cardBody = card.querySelector('.card-body');
            const addToCartBtn = document.createElement('button');
            addToCartBtn.className = 'btn btn-primary btn-sm mt-2';
            addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Agregar al Carrito';
            addToCartBtn.onclick = () => cart.addItem(product);
            
            cardBody.appendChild(addToCartBtn);
            
            // Add hover effect for product details
            card.addEventListener('click', function(e) {
                if (e.target.tagName !== 'BUTTON') {
                    showProductModal(product);
                }
            });
            
            card.style.cursor = 'pointer';
        }
    });
}

function showProductModal(product) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal fade" id="productModal" tabindex="-1" role="dialog">
            <div class="modal-dialog" role="document">
                <div class="modal-content bg-dark text-white">
                    <div class="modal-header">
                        <h5 class="modal-title">${product.name}</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">
                            <span>&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <p><strong>Precio:</strong> $${product.price}</p>
                        <p><strong>Categoría:</strong> ${product.category}</p>
                        <p>Producto de alta calidad disponible en TechShop. Garantía incluida.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary" onclick="cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('productModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal
    $('#productModal').modal('show');
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productName = card.getAttribute('data-name').toLowerCase();
            const cardTitle = card.querySelector('.card-title').textContent.toLowerCase();
            const cardText = card.querySelector('.card-text').textContent.toLowerCase();
            
            const matches = productName.includes(searchTerm) || 
                          cardTitle.includes(searchTerm) || 
                          cardText.includes(searchTerm);
            
            if (searchTerm === '' || matches) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Real-time search
    searchInput.addEventListener('input', performSearch);
}

// Filter functionality
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            const productCards = document.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// Newsletter functionality
function initializeNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail').value;
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.innerHTML = '<span class="loading-spinner"></span> Suscribiendo...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                cart.showNotification('¡Suscripción exitosa! Revisa tu email.');
                newsletterForm.reset();
                $('#newsletterModal').modal('hide');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Show newsletter modal after 30 seconds (optional)
    setTimeout(() => {
        if (!localStorage.getItem('newsletter_shown')) {
            $('#newsletterModal').modal('show');
            localStorage.setItem('newsletter_shown', 'true');
        }
    }, 30000);
}

// Checkout functionality
function initializeCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.items.length === 0) {
                cart.showNotification('Tu carrito está vacío');
                return;
            }
            
            const originalText = this.textContent;
            this.innerHTML = '<span class="loading-spinner"></span> Procesando...';
            this.disabled = true;
            
            setTimeout(() => {
                cart.showNotification('¡Pedido procesado exitosamente! Recibirás un email de confirmación.');
                cart.items = [];
                cart.saveCart();
                cart.updateCartDisplay();
                $('#cartModal').modal('hide');
                this.innerHTML = originalText;
                this.disabled = false;
            }, 3000);
        });
    }
}

// Add wishlist functionality
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        cart.showNotification('Producto removido de favoritos');
    } else {
        wishlist.push(productId);
        cart.showNotification('Producto agregado a favoritos');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistIcons();
}

function updateWishlistIcons() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = parseInt(btn.getAttribute('data-product-id'));
        const icon = btn.querySelector('i');
        
        if (wishlist.includes(productId)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#ff4757';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            icon.style.color = '#f5f6fa';
        }
    });
}