// ==========================================
// LUXURY SHOE STORE PORTFOLIO - JAVASCRIPT
// ==========================================

'use strict';

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        name: "Heritage Oxford",
        category: "formal",
        price: 450,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1582897085656-c636d006a246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Handcrafted Italian leather oxford with timeless elegance and superior comfort.",
        materials: "Italian Full-Grain Leather",
        construction: "Goodyear Welted",
        rating: 5,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Black", "Brown", "Cognac"],
        inStock: true
    },
    {
        id: 2,
        name: "Urban Elite",
        category: "sneakers",
        price: 320,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1552066344-2464c1135c32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Premium suede and leather sneakers designed for urban sophistication and all-day comfort.",
        materials: "Premium Suede & Leather",
        construction: "Cup Sole",
        rating: 4,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["White", "Black", "Navy", "Grey"],
        inStock: true
    },
    {
        id: 3,
        name: "Artisan Boot",
        category: "boots",
        price: 680,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Full-grain leather construction with traditional boot-making techniques and modern comfort features.",
        materials: "Full-Grain Leather",
        construction: "Hand-Stitched",
        rating: 5,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Brown", "Black", "Tan"],
        inStock: true
    },
    {
        id: 4,
        name: "Executive Loafer",
        category: "formal",
        price: 380,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1614252369475-531eba835eb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1582897085656-c636d006a246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Sophisticated penny loafer perfect for business and formal occasions with exceptional comfort.",
        materials: "Italian Calfskin",
        construction: "Blake Construction",
        rating: 4,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Black", "Brown"],
        inStock: true
    },
    {
        id: 5,
        name: "Casual Derby",
        category: "casual",
        price: 290,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Versatile derby shoes that transition seamlessly from casual to smart-casual occasions.",
        materials: "Nubuck Leather",
        construction: "Cemented",
        rating: 4,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Brown", "Navy", "Grey"],
        inStock: true
    },
    {
        id: 6,
        name: "Sport Runner",
        category: "sneakers",
        price: 250,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "High-performance athletic sneakers with luxury materials and advanced comfort technology.",
        materials: "Technical Mesh & Leather",
        construction: "Injection Molded",
        rating: 4,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["White", "Black", "Red"],
        inStock: true
    },
    {
        id: 7,
        name: "Desert Boot",
        category: "boots",
        price: 420,
        image: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Classic desert boot silhouette with premium suede construction and comfortable crepe sole.",
        materials: "Premium Suede",
        construction: "Goodyear Welted",
        rating: 5,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Sand", "Brown", "Grey"],
        inStock: true
    },
    {
        id: 8,
        name: "Weekend Slip-On",
        category: "casual",
        price: 220,
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        images: [
            "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        description: "Comfortable slip-on shoes perfect for weekend casual wear with premium leather construction.",
        materials: "Soft Leather",
        construction: "Slip-lasted",
        rating: 4,
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
        colors: ["Brown", "Black", "Tan"],
        inStock: true
    }
];

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let currentSlide = 0;
let filteredProducts = [...products];
let wishlistItems = JSON.parse(localStorage.getItem('wishlist')) || [];
let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

// ==========================================
// DOM ELEMENTS
// ==========================================

const loadingScreen = document.getElementById('loadingScreen');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');
const heroCarousel = document.getElementById('heroCarousel');
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselIndicators = document.getElementById('carouselIndicators');
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const productDetail = document.getElementById('productDetail');
const contactForm = document.getElementById('contactForm');
const wishlistIcon = document.querySelector('.wishlist-icon');
const cartIcon = document.querySelector('.cart-icon');
const wishlistCount = document.querySelector('.wishlist-count');
const cartCount = document.querySelector('.cart-count');
const techAnimation = document.getElementById('techAnimation');

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Hide loading screen after a refined, snappy delay
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1400);

    // Initialize components
    initializeNavigation();
    initializeCarousel();
    initializeProductGrid();
    initializeScrollEffects();
    initializeAnimations();
    initializeHeritageSection();
    initializeSearch();
    initializeModal();
    initializeContactForm();
    updateUICounters();

    // Load user preferences
    loadUserPreferences();
}

// ==========================================
// NAVIGATION
// ==========================================

function initializeNavigation() {
    // Mobile navigation toggle
    navToggle.addEventListener('click', toggleMobileMenu);

    // Navigation scroll effect
    window.addEventListener('scroll', handleNavbarScroll);

    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });

    // Search functionality
    document.querySelector('.search-icon').addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);
    
    // Close search on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            closeSearch();
        }
    });

    // Active navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function handleNavbarScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function handleSmoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }

    // Close mobile menu if open
    if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200 && scrollY < sectionTop + sectionHeight - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

function openSearch() {
    searchOverlay.classList.add('active');
    setTimeout(() => {
        searchInput.focus();
    }, 100);
}

function closeSearch() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
}

// ==========================================
// CAROUSEL
// ==========================================

function initializeCarousel() {
    if (!carouselTrack) return;

    // Navigation buttons
    prevBtn.addEventListener('click', goToPreviousSlide);
    nextBtn.addEventListener('click', goToNextSlide);

    // Indicators
    carouselIndicators.addEventListener('click', (e) => {
        if (e.target.classList.contains('indicator')) {
            const slideIndex = parseInt(e.target.dataset.slide);
            goToSlide(slideIndex);
        }
    });

    // Auto-play
    setInterval(goToNextSlide, 5000);

    // Touch/swipe support
    addTouchSupport();
}

function goToNextSlide() {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
}

function goToPreviousSlide() {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function updateCarousel() {
    const translateX = -currentSlide * 100;
    carouselTrack.style.transform = `translateX(${translateX}%)`;

    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });

    // Update slide classes
    document.querySelectorAll('.carousel-slide').forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
}

function addTouchSupport() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    heroCarousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    heroCarousel.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        e.preventDefault();
    });

    heroCarousel.addEventListener('touchend', () => {
        if (!isDragging) return;
        
        const diffX = startX - currentX;
        const threshold = 50;

        if (Math.abs(diffX) > threshold) {
            if (diffX > 0) {
                goToNextSlide();
            } else {
                goToPreviousSlide();
            }
        }

        isDragging = false;
    });
}

// ==========================================
// PRODUCT GRID & FILTERING
// ==========================================

function initializeProductGrid() {
    renderProducts();
    initializeFilters();
}

function initializeFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
}

function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Filter products
    if (filter === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === filter);
    }

    // Render filtered products with animation
    animateProductGridChange();
}

function renderProducts() {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card scroll-reveal';
    card.style.transitionDelay = `${index * 0.1}s`;
    
    const isInWishlist = wishlistItems.some(item => item.id === product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-overlay">
                <button class="overlay-btn wishlist-btn ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}" aria-label="Add to wishlist">
                    <svg viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                <button class="overlay-btn view-btn" data-product-id="${product.id}" aria-label="Quick view">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                </button>
                <button class="overlay-btn cart-btn" data-product-id="${product.id}" aria-label="Add to cart">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div class="product-price">$${product.price}</div>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                </div>
            </div>
        </div>
    `;

    // Add event listeners
    card.querySelector('.wishlist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
    });

    card.querySelector('.view-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product.id);
    });

    card.querySelector('.cart-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product.id);
    });

    card.addEventListener('click', () => {
        openProductModal(product.id);
    });

    return card;
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        } else {
            stars += '<svg class="star" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        }
    }
    return stars;
}

function animateProductGridChange() {
    // Fade out current products
    const currentCards = document.querySelectorAll('.product-card');
    currentCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
    });

    // Render new products after animation
    setTimeout(() => {
        renderProducts();
        
        // Trigger reveal animation
        setTimeout(() => {
            const newCards = document.querySelectorAll('.product-card');
            newCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('revealed');
                }, index * 100);
            });
        }, 100);
    }, 300);
}

// ==========================================
// PRODUCT MODAL
// ==========================================

function initializeModal() {
    modalClose.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.classList.contains('active')) {
            closeProductModal();
        }
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    renderProductDetail(product);
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

function renderProductDetail(product) {
    const isInWishlist = wishlistItems.some(item => item.id === product.id);
    
    productDetail.innerHTML = `
        <div class="product-detail-content">
            <div class="product-detail-images">
                <div class="main-image">
                    <img src="${product.image}" alt="${product.name}" id="mainProductImage">
                </div>
                <div class="image-thumbnails">
                    ${product.images.map((img, index) => `
                        <img src="${img}" alt="${product.name} view ${index + 1}" 
                             class="thumbnail ${index === 0 ? 'active' : ''}" 
                             onclick="changeMainImage('${img}', this)">
                    `).join('')}
                </div>
            </div>
            <div class="product-detail-info">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${Math.floor(Math.random() * 50) + 10} reviews)</span>
                </div>
                <div class="product-price">$${product.price}</div>
                <p class="product-description">${product.description}</p>
                
                <div class="product-specs">
                    <h4>Specifications</h4>
                    <ul>
                        <li><strong>Materials:</strong> ${product.materials}</li>
                        <li><strong>Construction:</strong> ${product.construction}</li>
                        <li><strong>Origin:</strong> Handcrafted in Italy</li>
                        <li><strong>Care:</strong> Professional cleaning recommended</li>
                    </ul>
                </div>
                
                <div class="product-options">
                    <div class="size-selector">
                        <label>Size:</label>
                        <select id="sizeSelect">
                            ${product.sizes.map(size => `<option value="${size}">US ${size}</option>`).join('')}
                        </select>
                    </div>
                    <div class="color-selector">
                        <label>Color:</label>
                        <div class="color-options">
                            ${product.colors.map((color, index) => `
                                <button class="color-option ${index === 0 ? 'active' : ''}" 
                                        data-color="${color}" 
                                        title="${color}"
                                        onclick="selectColor(this)">
                                    <span class="color-swatch" style="background-color: ${getColorCode(color)}"></span>
                                    ${color}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-primary btn-full" onclick="addToCart(${product.id})">
                        Add to Cart - $${product.price}
                    </button>
                    <button class="btn btn-secondary wishlist-toggle ${isInWishlist ? 'active' : ''}" 
                            onclick="toggleWishlist(${product.id})">
                        <svg viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
                
                <div class="product-features">
                    <div class="feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                            <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                            <line x1="12" y1="22.08" x2="12" y2="12"></line>
                        </svg>
                        <div>
                            <strong>Free Shipping</strong>
                            <p>On orders over $200</p>
                        </div>
                    </div>
                    <div class="feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M3 12h18m-9-9l9 9l-9 9"></path>
                        </svg>
                        <div>
                            <strong>30-Day Returns</strong>
                            <p>Full refund guarantee</p>
                        </div>
                    </div>
                    <div class="feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                        <div>
                            <strong>Lifetime Care</strong>
                            <p>Professional maintenance</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = imageSrc;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumbnail.classList.add('active');
}

function selectColor(colorOption) {
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('active');
    });
    colorOption.classList.add('active');
}

function getColorCode(colorName) {
    const colors = {
        'Black': '#000000',
        'Brown': '#8B4513',
        'Tan': '#D2B48C',
        'Cognac': '#A0522D',
        'White': '#FFFFFF',
        'Navy': '#000080',
        'Grey': '#808080',
        'Gray': '#808080',
        'Red': '#DC143C',
        'Sand': '#F4A460'
    };
    return colors[colorName] || '#CCCCCC';
}

// ==========================================
// SHOPPING CART & WISHLIST
// ==========================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            ...product,
            quantity: 1,
            selectedSize: 9, // Default size
            selectedColor: product.colors[0]
        });
    }

    updateCartStorage();
    updateUICounters();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Add visual feedback
    animateAddToCart();
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlistItems.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlistItems.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlistItems.push(product);
        showNotification(`${product.name} added to wishlist!`, 'success');
    }

    updateWishlistStorage();
    updateUICounters();
    updateWishlistButtons(productId);
}

function updateCartStorage() {
    localStorage.setItem('cart', JSON.stringify(cartItems));
}

function updateWishlistStorage() {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
}

function updateUICounters() {
    // Update wishlist counter
    if (wishlistItems.length > 0) {
        wishlistCount.textContent = wishlistItems.length;
        wishlistCount.classList.add('show');
    } else {
        wishlistCount.classList.remove('show');
    }

    // Update cart counter
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.add('show');
    } else {
        cartCount.classList.remove('show');
    }
}

function updateWishlistButtons(productId) {
    const isInWishlist = wishlistItems.some(item => item.id === productId);
    
    // Update product grid wishlist buttons
    document.querySelectorAll(`[data-product-id="${productId}"].wishlist-btn`).forEach(btn => {
        const svg = btn.querySelector('svg path');
        btn.classList.toggle('active', isInWishlist);
        svg.setAttribute('fill', isInWishlist ? 'currentColor' : 'none');
    });

    // Update modal wishlist button if open
    const modalWishlistBtn = document.querySelector('.wishlist-toggle');
    if (modalWishlistBtn) {
        modalWishlistBtn.classList.toggle('active', isInWishlist);
        modalWishlistBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        `;
    }
}

function animateAddToCart() {
    // Create a temporary element for cart animation
    const cartIcon = document.querySelector('.cart-icon');
    const tempElement = document.createElement('div');
    tempElement.innerHTML = '🛍️';
    tempElement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        z-index: 10000;
        pointer-events: none;
        animation: flyToCart 0.8s ease-out forwards;
    `;
    
    document.body.appendChild(tempElement);
    
    setTimeout(() => {
        tempElement.remove();
        cartIcon.style.animation = 'bounce 0.5s ease-out';
        setTimeout(() => {
            cartIcon.style.animation = '';
        }, 500);
    }, 800);
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

function initializeSearch() {
    searchInput.addEventListener('input', handleSearch);
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length < 2) {
        document.getElementById('searchSuggestions').innerHTML = '';
        return;
    }

    const matchingProducts = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.materials.toLowerCase().includes(query)
    );

    renderSearchSuggestions(matchingProducts, query);
}

function renderSearchSuggestions(products, query) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (products.length === 0) {
        suggestionsContainer.innerHTML = `
            <div class="search-suggestion no-results">
                <p>No products found for "${query}"</p>
            </div>
        `;
        return;
    }

    suggestionsContainer.innerHTML = products.slice(0, 5).map(product => `
        <div class="search-suggestion" onclick="selectSearchProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="suggestion-info">
                <h4>${highlightQuery(product.name, query)}</h4>
                <p class="suggestion-category">${product.category}</p>
                <p class="suggestion-price">$${product.price}</p>
            </div>
        </div>
    `).join('');
}

function highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function selectSearchProduct(productId) {
    closeSearch();
    openProductModal(productId);
}

// ==========================================
// CONTACT FORM
// ==========================================

function initializeContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactSubmit);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formValues = Object.fromEntries(formData);
    
    // Validate form
    if (!validateContactForm(formValues)) {
        return;
    }

    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    setTimeout(() => {
        showNotification('Thank you! Your consultation request has been sent.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

function validateContactForm(values) {
    const { name, email, service } = values;
    
    if (!name.trim()) {
        showNotification('Please enter your name', 'error');
        return false;
    }
    
    if (!email.trim() || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!service) {
        showNotification('Please select a service', 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==========================================
// SCROLL EFFECTS & ANIMATIONS
// ==========================================

function initializeScrollEffects() {
    // Initialize Intersection Observer for scroll reveals
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', handleParallaxEffect);
}

function handleParallaxEffect() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
    }
}

function initializeAnimations() {
    // Animate technology layers on hover
    if (techAnimation) {
        const layers = techAnimation.querySelectorAll('.tech-layer');
        
        techAnimation.addEventListener('mouseenter', () => {
            layers.forEach((layer, index) => {
                setTimeout(() => {
                    layer.style.transform = 'translateX(15px)';
                    layer.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
                }, index * 100);
            });
        });

        techAnimation.addEventListener('mouseleave', () => {
            layers.forEach((layer, index) => {
                setTimeout(() => {
                    layer.style.transform = 'translateX(0)';
                    layer.style.boxShadow = '';
                }, index * 50);
            });
        });
    }

    // Animate statistics on scroll
    animateCounters();
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// NOTIFICATIONS
// ==========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="closeNotification(this)">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification.querySelector('.notification-close'));
    }, 5000);
}

function closeNotification(closeBtn) {
    const notification = closeBtn.closest('.notification');
    notification.classList.remove('show');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// ==========================================
// USER PREFERENCES
// ==========================================

function loadUserPreferences() {
    // Load theme preference
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    
    // Load other preferences
    const preferences = JSON.parse(localStorage.getItem('preferences')) || {};
    
    // Apply preferences
    if (preferences.reducedMotion) {
        document.documentElement.classList.add('reduced-motion');
    }
}

function saveUserPreferences() {
    const preferences = {
        theme: document.documentElement.getAttribute('data-theme'),
        reducedMotion: document.documentElement.classList.contains('reduced-motion')
    };
    
    localStorage.setItem('preferences', JSON.stringify(preferences));
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================
// DYNAMIC CSS ANIMATIONS
// ==========================================

// Add dynamic CSS for animations
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        padding: 0;
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
        z-index: 10000;
        max-width: 350px;
        overflow: hidden;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification-content {
        padding: 16px 20px;
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .notification-success {
        border-left: 4px solid #10B981;
    }

    .notification-error {
        border-left: 4px solid #EF4444;
    }

    .notification-info {
        border-left: 4px solid #3B82F6;
    }

    .notification-message {
        flex: 1;
        font-size: 14px;
        color: #1F2937;
    }

    .notification-close {
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        color: #6B7280;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .notification-close:hover {
        color: #374151;
    }

    @keyframes flyToCart {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.8;
        }
        100% {
            transform: translate(calc(100vw - 100px), -100px) scale(0);
            opacity: 0;
        }
    }

    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }

    .search-suggestions {
        background: white;
        border-radius: 8px;
        margin-top: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        overflow: hidden;
    }

    .search-suggestion {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        gap: 12px;
        cursor: pointer;
        transition: background-color 0.2s ease;
        border-bottom: 1px solid #F3F4F6;
    }

    .search-suggestion:last-child {
        border-bottom: none;
    }

    .search-suggestion:hover {
        background-color: #F9FAFB;
    }

    .search-suggestion img {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border-radius: 4px;
    }

    .suggestion-info h4 {
        margin: 0;
        font-size: 14px;
        color: #1F2937;
    }

    .suggestion-category {
        font-size: 12px;
        color: #6B7280;
        text-transform: uppercase;
        margin: 2px 0;
    }

    .suggestion-price {
        font-size: 14px;
        font-weight: 600;
        color: #8B4513;
        margin: 0;
    }

    .search-suggestion mark {
        background-color: #FEF3C7;
        color: #92400E;
        padding: 0;
    }

    .no-results {
        text-align: center;
        color: #6B7280;
        font-style: italic;
    }

    .product-detail-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        align-items: start;
        padding: 32px;
        min-height: 100%;
    }

    .product-detail-images {
        position: sticky;
        top: 32px;
    }

    .main-image {
        width: 100%;
        height: 450px;
        overflow: hidden;
        border-radius: 20px;
        margin-bottom: 20px;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        position: relative;
        background: linear-gradient(135deg, #f8f6f3 0%, #f0ede8 100%);
    }

    .main-image::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, transparent 50%);
        border-radius: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .main-image:hover::before {
        opacity: 1;
    }

    .main-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        border-radius: 20px;
    }

    .main-image:hover img {
        transform: scale(1.08) rotate(1deg);
    }

    .image-thumbnails {
        display: flex;
        gap: 16px;
        overflow-x: auto;
        padding: 8px 4px;
        scrollbar-width: thin;
        scrollbar-color: rgba(139, 69, 19, 0.3) transparent;
    }

    .image-thumbnails::-webkit-scrollbar {
        height: 6px;
    }

    .image-thumbnails::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 3px;
    }

    .image-thumbnails::-webkit-scrollbar-thumb {
        background: rgba(139, 69, 19, 0.3);
        border-radius: 3px;
    }

    .thumbnail {
        width: 88px;
        height: 88px;
        object-fit: cover;
        border-radius: 12px;
        cursor: pointer;
        border: 3px solid transparent;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .thumbnail:hover {
        border-color: rgba(139, 69, 19, 0.5);
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 8px 20px rgba(139, 69, 19, 0.2);
    }

    .thumbnail.active {
        border-color: #8B4513;
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(139, 69, 19, 0.3);
    }

    .product-detail-info {
        padding: 16px 0;
    }

    .product-category {
        font-size: 12px;
        color: #8B4513;
        letter-spacing: 0.1em;
        font-weight: 600;
        text-transform: uppercase;
        margin-bottom: 12px;
        position: relative;
    }

    .product-category::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 30px;
        height: 2px;
        background: linear-gradient(90deg, #8B4513, #d4af37);
        border-radius: 1px;
    }

    .product-detail-info h2 {
        font-family: 'Playfair Display', serif;
        font-size: 32px;
        font-weight: 500;
        color: #1a1a1a;
        margin-bottom: 16px;
        line-height: 1.2;
    }

    .product-rating {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 20px;
    }

    .rating-count {
        font-size: 14px;
        color: #6B7280;
        font-weight: 500;
    }

    .product-price {
        font-family: 'Playfair Display', serif;
        font-size: 36px;
        font-weight: 600;
        color: #8B4513;
        margin-bottom: 24px;
        position: relative;
        display: inline-block;
    }

    .product-description {
        font-size: 16px;
        line-height: 1.7;
        color: #4a4a4a;
        margin-bottom: 32px;
        font-weight: 400;
    }

    .product-specs {
        background: rgba(248, 246, 243, 0.8);
        padding: 24px;
        border-radius: 16px;
        margin-bottom: 32px;
        border: 1px solid rgba(212, 175, 55, 0.1);
    }

    .product-specs h4 {
        font-size: 18px;
        font-weight: 600;
        color: #1a1a1a;
        margin-bottom: 16px;
        position: relative;
        padding-left: 20px;
    }

    .product-specs h4::before {
        content: '★';
        position: absolute;
        left: 0;
        color: #d4af37;
    }

    .product-specs ul {
        list-style: none;
        padding: 0;
    }

    .product-specs li {
        padding: 12px 0;
        border-bottom: 1px solid rgba(212, 175, 55, 0.15);
        font-size: 15px;
        color: #4a4a4a;
        display: flex;
        align-items: center;
    }

    .product-specs li::before {
        content: '✓';
        color: #8B4513;
        font-weight: bold;
        margin-right: 12px;
        font-size: 14px;
    }

    .product-specs li:last-child {
        border-bottom: none;
    }

    .product-options {
        margin: 32px 0;
        background: white;
        padding: 28px;
        border-radius: 20px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(212, 175, 55, 0.1);
    }

    .size-selector,
    .color-selector {
        margin-bottom: 28px;
    }

    .size-selector:last-child,
    .color-selector:last-child {
        margin-bottom: 0;
    }

    .size-selector label,
    .color-selector label {
        display: block;
        font-weight: 600;
        margin-bottom: 12px;
        color: #1F2937;
        font-size: 16px;
        position: relative;
        padding-left: 20px;
    }

    .size-selector label::before {
        content: '📏';
        position: absolute;
        left: 0;
        font-size: 14px;
    }

    .color-selector label::before {
        content: '🎨';
        position: absolute;
        left: 0;
        font-size: 14px;
    }

    .size-selector select {
        width: 100%;
        padding: 16px 20px;
        border: 2px solid #E5E7EB;
        border-radius: 12px;
        font-size: 16px;
        background: white;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Inter', sans-serif;
        appearance: none;
        background-image: url('data:image/svg+xml;charset=US-ASCII,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 5"><path fill="%23999" d="M2 0L0 2h4zm0 5L0 3h4z"/></svg>');
        background-repeat: no-repeat;
        background-position: right 16px center;
        background-size: 12px;
    }

    .size-selector select:focus {
        outline: none;
        border-color: #8B4513;
        box-shadow: 0 0 0 4px rgba(139, 69, 19, 0.1);
    }

    .size-selector select:hover {
        border-color: rgba(139, 69, 19, 0.5);
    }

    .color-options {
        display: flex;
        gap: 16px;
        flex-wrap: wrap;
    }

    .color-option {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 18px;
        border: 2px solid #E5E7EB;
        border-radius: 14px;
        background: white;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        font-size: 15px;
        font-weight: 500;
        position: relative;
        overflow: hidden;
    }

    .color-option::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
        transition: left 0.5s ease;
    }

    .color-option:hover::before {
        left: 100%;
    }

    .color-option:hover {
        border-color: rgba(139, 69, 19, 0.5);
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(139, 69, 19, 0.15);
    }

    .color-option.active {
        border-color: #8B4513;
        background: rgba(139, 69, 19, 0.05);
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(139, 69, 19, 0.2);
    }

    .color-swatch {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid #E5E7EB;
        position: relative;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .color-option.active .color-swatch {
        border-color: #8B4513;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2), 0 0 0 2px rgba(139, 69, 19, 0.3);
    }

    .product-actions {
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 32px 0;
    }

    .product-actions .btn {
        padding: 18px 24px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 14px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        text-transform: none;
        letter-spacing: 0.01em;
    }

    .product-actions .btn-primary {
        background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
        border: none;
        color: white;
        box-shadow: 0 8px 25px rgba(139, 69, 19, 0.3);
    }

    .product-actions .btn-primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 35px rgba(139, 69, 19, 0.4);
        background: linear-gradient(135deg, #A0522D 0%, #8B4513 100%);
    }

    .product-actions .btn-secondary {
        background: transparent;
        border: 2px solid #8B4513;
        color: #8B4513;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
    }

    .product-actions .btn-secondary:hover {
        background: #8B4513;
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(139, 69, 19, 0.3);
    }

    .product-actions .btn svg {
        width: 20px;
        height: 20px;
    }

    .product-features {
        margin-top: 40px;
        padding-top: 32px;
        border-top: 1px solid rgba(212, 175, 55, 0.2);
        background: linear-gradient(135deg, rgba(248, 246, 243, 0.5) 0%, rgba(255, 255, 255, 0.8) 100%);
        padding: 32px;
        border-radius: 20px;
        margin-bottom: 32px;
    }

    .feature {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 24px;
        padding: 20px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        border: 1px solid rgba(212, 175, 55, 0.1);
        transition: all 0.3s ease;
    }

    .feature:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(212, 175, 55, 0.15);
    }

    .feature:last-child {
        margin-bottom: 0;
    }

    .feature svg {
        width: 28px;
        height: 28px;
        color: #8B4513;
        flex-shrink: 0;
        padding: 8px;
        background: rgba(139, 69, 19, 0.1);
        border-radius: 8px;
    }

    .feature div {
        flex: 1;
    }

    .feature strong {
        display: block;
        margin-bottom: 6px;
        color: #1F2937;
        font-size: 16px;
        font-weight: 600;
    }

    .feature p {
        color: #6B7280;
        font-size: 14px;
        margin: 0;
        line-height: 1.5;
    }

    /* Mobile Responsiveness */
    @media (max-width: 768px) {
        .product-detail-content {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 24px 20px;
        }

        .main-image {
            height: 350px;
            border-radius: 16px;
        }

        .thumbnail {
            width: 70px;
            height: 70px;
        }

        .product-detail-info h2 {
            font-size: 28px;
        }

        .product-price {
            font-size: 32px;
        }

        .product-specs,
        .product-options,
        .product-features {
            padding: 20px;
            border-radius: 16px;
        }

        .color-options {
            gap: 12px;
        }

        .color-option {
            padding: 10px 14px;
            font-size: 14px;
        }

        .feature {
            padding: 16px;
            gap: 16px;
        }

        .feature svg {
            width: 24px;
            height: 24px;
        }
    }

    .feature p {
        margin: 0;
        font-size: 14px;
        color: #6B7280;
    }

    @media (max-width: 768px) {
        .product-detail-content {
            grid-template-columns: 1fr;
            gap: 24px;
        }

        .main-image {
            height: 300px;
        }

        .thumbnail {
            width: 60px;
            height: 60px;
        }

        .color-options {
            gap: 8px;
        }

        .color-option {
            padding: 6px 10px;
            font-size: 13px;
        }
    }
`;

document.head.appendChild(dynamicStyles);

// ==========================================
// PERFORMANCE OPTIMIZATIONS
// ==========================================

// Optimize scroll events
const optimizedScrollHandler = throttle(handleNavbarScroll, 16);
const optimizedParallaxHandler = throttle(handleParallaxEffect, 16);

window.removeEventListener('scroll', handleNavbarScroll);
window.removeEventListener('scroll', handleParallaxEffect);

window.addEventListener('scroll', optimizedScrollHandler);
window.addEventListener('scroll', optimizedParallaxHandler);

// Preload critical images
function preloadImages() {
    const criticalImages = [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', preloadImages);

// ==========================================
// HERITAGE SECTION INTERACTIVE FUNCTIONALITY
// ==========================================

function initializeHeritageSection() {
    // Initialize color swatch interactions
    initializeColorSwatches();
    
    // Initialize scroll-triggered animations
    initializeHeritageAnimations();
    
    // Initialize premium CTA interactions
    initializePremiumCTA();
    
    // Initialize counter animations
    initializeHeritageCounters();
    
    // Initialize parallax mouse movement
    initializeHeritageParallax();
}

function initializeColorSwatches() {
    const colorSwatches = document.querySelectorAll('.heritage-product-showcase .color-swatch');
    
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            // Remove active class from siblings
            const siblings = this.parentElement.querySelectorAll('.color-swatch');
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active class to clicked swatch
            this.classList.add('active');
            
            // Add visual feedback
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
        
        // Add hover effect
        swatch.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        swatch.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
            }
        });
    });
}

function initializeHeritageAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const heritageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animationType = element.getAttribute('data-animate');
                const delay = element.getAttribute('data-delay') || '0';
                
                setTimeout(() => {
                    switch(animationType) {
                        case 'fadeInUp':
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                            break;
                        case 'fadeInRight':
                            element.style.opacity = '1';
                            element.style.transform = 'translateX(0)';
                            break;
                        case 'slideInLeft':
                            element.style.opacity = '1';
                            element.style.transform = 'translateX(0)';
                            break;
                        case 'slideInUp':
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                            break;
                    }
                    
                    element.classList.add('animate');
                }, parseInt(delay));
                
                heritageObserver.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe heritage elements with animation attributes
    document.querySelectorAll('#heritage [data-animate]').forEach(el => {
        heritageObserver.observe(el);
    });
}

function initializePremiumCTA() {
    const premiumCTA = document.querySelector('.premium-cta');
    
    if (premiumCTA) {
        premiumCTA.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            createRippleEffect(this, e);
            
            // Scroll to collections section after animation
            setTimeout(() => {
                const collectionsSection = document.getElementById('collections');
                if (collectionsSection) {
                    collectionsSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 300);
        });
        
        // Add breathing animation on scroll into view
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'breathe 3s ease-in-out infinite';
                } else {
                    entry.target.style.animation = '';
                }
            });
        }, { threshold: 0.5 });
        
        ctaObserver.observe(premiumCTA);
    }
}

function createRippleEffect(button, event) {
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        background-color: rgba(255, 255, 255, 0.3);
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
    `;
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function initializeHeritageCounters() {
    const statNumbers = document.querySelectorAll('.heritage-stats .stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = target.getAttribute('data-target');
                
                if (finalNumber) {
                    animateCounterUp(target, parseInt(finalNumber));
                    counterObserver.unobserve(target);
                }
            }
        });
    }, { threshold: 0.7 });
    
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });
}

function animateCounterUp(element, target) {
    const duration = 2500;
    const stepTime = 50;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;
    
    element.classList.add('animate');
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
            
            // Add celebration effect
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

function initializeHeritageParallax() {
    const heritageSection = document.getElementById('heritage');
    const showcaseCard = document.querySelector('.showcase-card');
    
    if (heritageSection && showcaseCard) {
        let requestId;
        
        function handleMouseMove(e) {
            if (requestId) {
                cancelAnimationFrame(requestId);
            }
            
            requestId = requestAnimationFrame(() => {
                const rect = heritageSection.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                const tiltX = (y - 0.5) * 10;
                const tiltY = (x - 0.5) * -10;
                
                showcaseCard.style.transform = `
                    perspective(1000px) 
                    rotateX(${tiltX}deg) 
                    rotateY(${tiltY}deg) 
                    translateZ(20px)
                `;
            });
        }
        
        function handleMouseLeave() {
            if (requestId) {
                cancelAnimationFrame(requestId);
            }
            
            showcaseCard.style.transform = '';
        }
        
        // Add throttled event listeners
        heritageSection.addEventListener('mousemove', throttle(handleMouseMove, 16));
        heritageSection.addEventListener('mouseleave', handleMouseLeave);
    }
}

// ==========================================
// ADDITIONAL HERITAGE SECTION UTILITIES
// ==========================================

// Enhanced product image interaction
function initializeProductImageEffects() {
    const productImage = document.querySelector('.product-hero-image');
    
    if (productImage) {
        let isHovered = false;
        
        productImage.addEventListener('mouseenter', function() {
            isHovered = true;
            this.style.filter = 'brightness(1.1) contrast(1.05)';
        });
        
        productImage.addEventListener('mouseleave', function() {
            isHovered = false;
            this.style.filter = '';
        });
        
        // Add subtle animation loop
        setInterval(() => {
            if (!isHovered) {
                productImage.style.transform = 'scale(1.01)';
                setTimeout(() => {
                    if (!isHovered) {
                        productImage.style.transform = '';
                    }
                }, 1000);
            }
        }, 8000);
    }
}

// Initialize additional effects when heritage section loads
document.addEventListener('DOMContentLoaded', () => {
    // Delay initialization to ensure DOM is fully loaded
    setTimeout(() => {
        initializeProductImageEffects();
    }, 1000);
});

// ==========================================
// SERVICE WORKER REGISTRATION (Progressive Web App)
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
