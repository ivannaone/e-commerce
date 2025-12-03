// Data Produk
const products = [
    { id: 1, name: "Dress Casual Wanita", price: 150000, category: "fashion", image: "https://i.pinimg.com/1200x/de/29/a7/de29a7de9c22a53dfe5ca35623d56d99.jpg", rating: 4.5 },
    { id: 2, name: "Sunscreen ", price: 2500000, category: "kecantikan", image: "https://i.pinimg.com/1200x/d2/ee/b4/d2eeb45ccb95286575b4fcdfdf49aedd.jpg", rating: 4.2 },
    { id: 3, name: "Lipstick Matte", price: 50000, category: "kecantikan", image: "https://i.pinimg.com/736x/b7/7a/50/b77a508324e8d2469d23ad92ee32259b.jpg", rating: 4.8 },
    { id: 4, name: "Nasi Goreng Spesial", price: 25000, category: "makanan", image: "https://i.pinimg.com/1200x/9b/a8/b3/9ba8b3559056362d92be38bd3eff8ba0.jpg", rating: 4.6 },
    { id: 5, name: "Tas Selempang Kulit", price: 200000, category: "aksesoris", image: "https://i.pinimg.com/1200x/47/0a/a8/470aa8431d4f85a43e9a32feb8948dc2.jpg", rating: 4.3 },
    { id: 6, name: "Blender Multifungsi", price: 300000, category: "rumah-tangga", image: "https://i.pinimg.com/736x/b4/0c/00/b40c00945a26a2174521cbf148ac725c.jpg", rating: 4.4 },
    { id: 7, name: "Baju Wanita", price: 75000, category: "fashion", image: "https://i.pinimg.com/1200x/65/97/c8/6597c8af2cc825745aa538182af7b117.jpg", rating: 4.1 },
    { id: 8, name: "Laptop Gaming", price: 8000000, category: "elektronik", image: "https://i.pinimg.com/736x/63/26/50/632650d4a548158dfc3120f93ca95ce1.jpg", rating: 4.7 },
    { id: 9, name: "Masker Wajah", price: 35000, category: "kecantikan", image: "https://i.pinimg.com/1200x/4c/fa/ca/4cfaca227d10d9f1f1f13e118f9a24dd.jpg", rating: 4.5 },
    { id: 10, name: "Ayam Bakar Madu", price: 40000, category: "makanan", image: "https://i.pinimg.com/736x/94/18/f9/9418f92a8f3290922994575d5f01ce17.jpg", rating: 4.9 },
    { id: 11, name: "Jam Tangan Analog", price: 150000, category: "aksesoris", image: "https://i.pinimg.com/1200x/81/97/af/8197af17aaddfe9a0df150e23f2ecd77.jpg", rating: 4.2 },
    { id: 12, name: "Setrika Uap", price: 180000, category: "rumah-tangga", image: "https://i.pinimg.com/736x/94/fd/4f/94fd4ffc90b2febc796f6e8301337178.jpg", rating: 4.3 },
    { id: 13, name: "Celana Jeans", price: 200000, category: "fashion", image: "https://i.pinimg.com/736x/6b/68/f5/6b68f565f9cea062a6349f758bc83f53.jpg", rating: 4.4 },
    { id: 14, name: "Headphone Wireless", price: 350000, category: "elektronik", image: "https://i.pinimg.com/1200x/7e/70/1f/7e701fab64725165a33cb700ea183642.jpg", rating: 4.6 },
    { id: 15, name: "Parfum Wanita", price: 120000, category: "kecantikan", image: "https://i.pinimg.com/1200x/fa/4b/fa/fa4bfaf1a9d4c9f6e197822158fef490.jpg", rating: 4.7 },
    { id: 16, name: "Pizza Margherita", price: 55000, category: "makanan", image: "https://i.pinimg.com/1200x/9d/2f/62/9d2f62b46c1a23bd26df0d455c3a388f.jpg", rating: 4.8 },
    { id: 17, name: "Dompet Kulit", price: 100000, category: "aksesoris", image: "https://i.pinimg.com/1200x/89/b4/06/89b4065958b01b7fc6d3b46f68b04ac2.jpg", rating: 4.1 },
    { id: 18, name: "Vacuum Cleaner", price: 450000, category: "rumah-tangga", image: "https://i.pinimg.com/1200x/01/9b/0b/019b0b63f7f60b1a9aac9bcdf202d498.jpg", rating: 4.5 },
    { id: 19, name: "Sepatu Sneakers", price: 250000, category: "fashion", image: "https://i.pinimg.com/736x/1c/94/78/1c947836fc1225807ced24e3e9b9c4dd.jpg", rating: 4.3 },
    { id: 20, name: "Tablet Android", price: 1500000, category: "elektronik", image: "https://i.pinimg.com/736x/c6/99/e0/c699e041593ef173a922d55d2dc570b4.jpg", rating: 4.4 }
];
// Variabel Global
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentCategory = 'all';
let currentTheme = localStorage.getItem('theme') || 'light';
// Inisialisasi Aplikasi
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadProducts();
    setupEventListeners();
    updateCartDisplay();
    updateWishlistDisplay();
    updateHistoryDisplay();
    applyTheme();
    setupScrollToTop();
}
// Setup Event Listeners
function setupEventListeners() {
    // Search Bar
    document.getElementById('search-bar').addEventListener('input', filterProducts);
    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentCategory = this.dataset.category;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterProducts();
        });
    });
    // Theme Toggle
    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
    // Cart Icon
    document.getElementById('cart-icon').addEventListener('click', toggleCartSidebar);
    // Wishlist Icon
    document.getElementById('wishlist-icon').addEventListener('click', toggleWishlistSidebar);
    // History Icon
    document.getElementById('history-icon').addEventListener('click', toggleHistorySidebar);
    // Checkout Button
    document.getElementById('checkout-btn').addEventListener('click', openPaymentModal);
    // Payment Modal
    document.querySelector('.close-btn').addEventListener('click', closePaymentModal);
    document.getElementById('payment-form').addEventListener('submit', processPayment);

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('payment-modal');
        if (event.target === modal) {
            closePaymentModal();
        }
    });
}

// Load Products
function loadProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">Rp ${product.price.toLocaleString()}</p>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span>${product.rating}</span>
            </div>
            <span class="product-category">${getCategoryName(product.category)}</span>
            <div class="product-actions">
                <button class="btn-secondary add-to-cart-btn" data-id="${product.id}">Tambah ke Keranjang</button>
                <button class="wishlist-btn ${wishlist.some(item => item.id === product.id) ? 'active' : ''}" data-id="${product.id}">❤</button>
            </div>
        </div>
    `;

    // Event Listeners untuk card
    card.querySelector('.add-to-cart-btn').addEventListener('click', () => addToCart(product.id));
    card.querySelector('.wishlist-btn').addEventListener('click', () => toggleWishlist(product.id));

    return card;
}

// Get Category Name
function getCategoryName(category) {
    const categories = {
        fashion: 'Fashion',
        elektronik: 'Elektronik',
        kecantikan: 'Kecantikan',
        makanan: 'Makanan',
        aksesoris: 'Aksesoris',
        'rumah-tangga': 'Rumah Tangga'
    };
    return categories[category] || category;
}

// Filter Products
function filterProducts() {
    const searchTerm = document.getElementById('search-bar').value.toLowerCase();
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        return matchesSearch && matchesCategory;
    });

    displayFilteredProducts(filteredProducts);
}

// Display Filtered Products
function displayFilteredProducts(filteredProducts) {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p>Tidak ada produk yang ditemukan.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    showToast('Produk berhasil ditambahkan ke keranjang!');
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Produk dihapus dari wishlist!');
    } else {
        const product = products.find(p => p.id === productId);
        wishlist.push(product);
        showToast('Produk ditambahkan ke wishlist!');
    }

    saveWishlist();
    updateWishlistDisplay();
    loadProducts(); // Refresh product cards to update wishlist buttons
}

// Update Cart Display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Keranjang Anda kosong.</p>';
        cartTotal.textContent = 'Rp 0';
        cartCount.textContent = '0';
        checkoutBtn.disabled = true;
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemElement = createCartItem(item);
        cartItems.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = `Rp ${total.toLocaleString()}`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    checkoutBtn.disabled = false;
}

// Create Cart Item
function createCartItem(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
            <h4 class="cart-item-name">${item.name}</h4>
            <p class="cart-item-price">Rp ${(item.price * item.quantity).toLocaleString()}</p>
            <div class="quantity-controls">
                <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                <button class="remove-btn" data-id="${item.id}">🗑️</button>
            </div>
        </div>
    `;

    // Event Listeners
    itemDiv.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.dataset.action;
            updateQuantity(item.id, action);
        });
    });

    itemDiv.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id));

    return itemDiv;
}

// Update Quantity
function updateQuantity(productId, action) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    if (action === 'increase') {
        item.quantity += 1;
    } else if (action === 'decrease') {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
    }

    saveCart();
    updateCartDisplay();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showToast('Produk dihapus dari keranjang!');
}

// Update Wishlist Display
function updateWishlistDisplay() {
    const wishlistItems = document.getElementById('wishlist-items');
    const wishlistCount = document.getElementById('wishlist-count');

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p>Wishlist Anda kosong.</p>';
        wishlistCount.textContent = '0';
        return;
    }

    wishlistItems.innerHTML = '';
    wishlistCount.textContent = wishlist.length;

    wishlist.forEach(item => {
        const itemElement = createWishlistItem(item);
        wishlistItems.appendChild(itemElement);
    });
}

// Create Wishlist Item
function createWishlistItem(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'wishlist-item';
    itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="wishlist-item-info">
            <h4 class="wishlist-item-name">${item.name}</h4>
            <p class="wishlist-item-price">Rp ${item.price.toLocaleString()}</p>
            <button class="btn-secondary add-to-cart-btn" data-id="${item.id}">Tambah ke Keranjang</button>
            <button class="remove-btn" data-id="${item.id}">🗑️</button>
        </div>
    `;

    // Event Listeners
    itemDiv.querySelector('.add-to-cart-btn').addEventListener('click', () => addToCart(item.id));
    itemDiv.querySelector('.remove-btn').addEventListener('click', () => toggleWishlist(item.id));

    return itemDiv;
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Save Wishlist to LocalStorage
function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Toggle Theme
function toggleTheme() {
    console.log('Toggle theme clicked, current theme:', currentTheme);
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    console.log('New theme:', currentTheme);
    applyTheme();
    localStorage.setItem('theme', currentTheme);
    showToast(`Mode ${currentTheme === 'light' ? 'terang' : 'gelap'} diaktifkan!`);
}

// Apply Theme
function applyTheme() {
    console.log('Applying theme:', currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.textContent = currentTheme === 'light' ? '☀' : '🌙';
        console.log('Theme button text set to:', themeBtn.textContent);
    } else {
        console.error('Theme button not found!');
    }
}

// Toggle Cart Sidebar
function toggleCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');

    // Close wishlist sidebar if open
    wishlistSidebar.classList.remove('active');

    // Toggle cart sidebar
    cartSidebar.classList.toggle('active');
}

// Toggle Wishlist Sidebar
function toggleWishlistSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const historySidebar = document.getElementById('history-sidebar');

    // Close other sidebars if open
    cartSidebar.classList.remove('active');
    historySidebar.classList.remove('active');

    // Toggle wishlist sidebar
    wishlistSidebar.classList.toggle('active');
}

// Toggle History Sidebar
function toggleHistorySidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const historySidebar = document.getElementById('history-sidebar');

    // Close other sidebars if open
    cartSidebar.classList.remove('active');
    wishlistSidebar.classList.remove('active');

    // Toggle history sidebar
    historySidebar.classList.toggle('active');
}

// Open Payment Modal
function openPaymentModal() {
    const modal = document.getElementById('payment-modal');
    modal.style.display = 'block';
}

// Close Payment Modal
function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    modal.style.display = 'none';
}

// Process Payment
function processPayment(event) {
    event.preventDefault();

    const paymentMethod = document.getElementById('payment-method').value;
    const buyerName = document.getElementById('buyer-name').value;
    const buyerAddress = document.getElementById('buyer-address').value;
    const buyerPhone = document.getElementById('buyer-phone').value;

    // Simulasi pembayaran berhasil
    const transaction = {
        id: Date.now(),
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        paymentMethod: paymentMethod,
        buyer: { name: buyerName, address: buyerAddress, phone: buyerPhone },
        status: 'Berhasil',
        date: new Date().toISOString()
    };

    // Simpan transaksi ke localStorage
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));

    // Kosongkan keranjang
    cart = [];
    saveCart();
    updateCartDisplay();

    // Tutup modal dan tampilkan pesan sukses
    closePaymentModal();
    showToast('Pembayaran berhasil! Terima kasih atas pembelian Anda.');

    // Reset form
    document.getElementById('payment-form').reset();
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update History Display
function updateHistoryDisplay() {
    const historyItems = document.getElementById('history-items');
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    if (transactions.length === 0) {
        historyItems.innerHTML = '<p>Riwayat pembelian Anda kosong.</p>';
        return;
    }

    historyItems.innerHTML = '';
    transactions.forEach(transaction => {
        const itemElement = createHistoryItem(transaction);
        historyItems.appendChild(itemElement);
    });
}

// Create History Item
function createHistoryItem(transaction) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'history-item';
    itemDiv.innerHTML = `
        <h4>Transaksi #${transaction.id}</h4>
        <p>Total: Rp ${transaction.total.toLocaleString()}</p>
        <p>Metode Pembayaran: ${transaction.paymentMethod}</p>
        <p>Tanggal: ${new Date(transaction.date).toLocaleDateString()}</p>
        <p>Status: ${transaction.status}</p>
        <button class="btn-secondary view-details-btn" data-id="${transaction.id}">Lihat Detail</button>
    `;

    // Event Listener
    itemDiv.querySelector('.view-details-btn').addEventListener('click', () => viewTransactionDetails(transaction.id));

    return itemDiv;
}

// View Transaction Details
function viewTransactionDetails(transactionId) {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    const transaction = transactions.find(t => t.id === transactionId);

    if (!transaction) return;

    let details = `Transaksi #${transaction.id}\n\n`;
    details += `Tanggal: ${new Date(transaction.date).toLocaleDateString()}\n`;
    details += `Total: Rp ${transaction.total.toLocaleString()}\n`;
    details += `Metode Pembayaran: ${transaction.paymentMethod}\n`;
    details += `Pembeli: ${transaction.buyer.name}\n`;
    details += `Alamat: ${transaction.buyer.address}\n`;
    details += `Telepon: ${transaction.buyer.phone}\n\n`;
    details += 'Produk:\n';

    transaction.items.forEach(item => {
        details += `- ${item.name} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString()}\n`;
    });

    alert(details);
}

// Setup Scroll to Top
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}