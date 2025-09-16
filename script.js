// Shopping cart functionality
let cart = [];
let cartTotal = 0;

// DOM elements
const cartBtn = document.querySelector('.cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.querySelector('.close');
const cartItems = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const checkoutBtn = document.querySelector('.checkout-btn');

// FAQ functionality
const faqQuestions = document.querySelectorAll('.faq-question');

// Smooth scrolling for navigation
const navLinks = document.querySelectorAll('.nav-menu a');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeFAQ();
    initializeNavigation();
    initializeScrollEffects();
});

// Cart functionality
function initializeCart() {
    // Add to cart button listeners
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                const product = this.getAttribute('data-product');
                const price = parseInt(this.getAttribute('data-price'));
                const productName = this.parentElement.querySelector('h3').textContent;
                
                addToCart(product, productName, price);
                
                // Visual feedback
                this.textContent = '追加しました！';
                setTimeout(() => {
                    this.textContent = 'カートに追加';
                }, 1000);
            }
        });
    });

    // Cart modal listeners
    cartBtn.addEventListener('click', openCartModal);
    closeModal.addEventListener('click', closeCartModal);
    checkoutBtn.addEventListener('click', checkout);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCartModal();
        }
    });

    updateCartDisplay();
}

function addToCart(productId, productName, price) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    
    // Add animation effect
    cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toLocaleString();
    
    // Update cart items display
    renderCartItems();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #ccc; padding: 2rem;">カートは空です</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>数量: 
                    <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" style="background: #333; color: #fff; border: none; padding: 0.2rem 0.5rem; margin: 0 0.5rem; cursor: pointer;">-</button>
                    ${item.quantity}
                    <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" style="background: #333; color: #fff; border: none; padding: 0.2rem 0.5rem; margin: 0 0.5rem; cursor: pointer;">+</button>
                </p>
            </div>
            <div class="item-price">
                ¥${(item.price * item.quantity).toLocaleString()}
                <button onclick="removeFromCart('${item.id}')" style="display: block; background: #ff4444; color: #fff; border: none; padding: 0.3rem 0.6rem; margin-top: 0.5rem; cursor: pointer; border-radius: 3px; font-size: 0.8rem;">削除</button>
            </div>
        </div>
    `).join('');
}

function openCartModal() {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function checkout() {
    if (cart.length === 0) {
        alert('カートが空です');
        return;
    }
    
    alert(`ご注文ありがとうございます！\n合計: ¥${cartTotal.toLocaleString()}\n\n実際の決済システムは実装されていません。`);
    cart = [];
    updateCartDisplay();
    closeCartModal();
}

// FAQ functionality
function initializeFAQ() {
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = answer.classList.contains('active');
            
            // Close all other answers
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.classList.remove('active');
            });
            
            // Toggle current answer
            if (!isActive) {
                answer.classList.add('active');
            }
        });
    });
}

// Navigation functionality
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // CTA button functionality
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const productsSection = document.querySelector('#products');
            if (productsSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = productsSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Scroll effects
function initializeScrollEffects() {
    // Header background opacity on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 50) {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.8)';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-item, .product-card, .collection-item, .faq-item');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// Search functionality (basic implementation)
document.querySelector('.search-btn').addEventListener('click', function() {
    const searchTerm = prompt('商品を検索:');
    if (searchTerm) {
        searchProducts(searchTerm);
    }
});

function searchProducts(term) {
    const products = document.querySelectorAll('.product-card');
    const searchTerm = term.toLowerCase();
    let found = false;
    
    products.forEach(product => {
        const productName = product.querySelector('h3').textContent.toLowerCase();
        const productDesc = product.querySelector('.product-description').textContent.toLowerCase();
        
        if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
            product.style.display = 'block';
            product.style.border = '2px solid #00ff88';
            found = true;
            
            // Scroll to first match
            if (!found) {
                product.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } else {
            product.style.display = 'none';
        }
    });
    
    if (!found) {
        alert('該当する商品が見つかりませんでした。');
        // Reset display
        products.forEach(product => {
            product.style.display = 'block';
            product.style.border = 'none';
        });
    }
    
    setTimeout(() => {
        products.forEach(product => {
            product.style.border = 'none';
        });
    }, 3000);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to close modal
    if (e.key === 'Escape' && cartModal.style.display === 'block') {
        closeCartModal();
    }
    
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-btn').click();
    }
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Set initial opacity for animation
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Make functions globally available for inline onclick handlers
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;