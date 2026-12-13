// FUNZIONE TOAST
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.innerText = message;
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

const products = [
    { id: 1, category: "smartphone", title: "Oppo A6X 4G 128GB 4GB RAM Dual SIM Purple Europa", price: 155.00, img: "oppo-a6x.jpg" },
    { id: 2, category: "smartphone", title: "Motorola Moto G17 256GB 4GB RAM Dual SIM Bordeaux Europa", price: 189.00, img: "moto-g17.jpg" },
    { id: 3, category: "smartphone", title: "Motorola Edge 70 Plus 5G 256GB 8GB RAM Mountain View Europa", price: 435.00, img: "edge70.jpg" },
    { id: 4, category: "smartphone", title: "Apple iPhone Duo 256GB Star White Europa", price: 2559.00, img: "iphone-duo.jpg" },
    { id: 5, category: "smartphone", title: "Motorola Moto G87 5G 256GB 12GB RAM Overture Europa", price: 279.00, img: "moto-g87.jpg" },
    { id: 6, category: "smartphone", title: "Samsung Galaxy A18 4G A185 128GB 4GB RAM Dual Sim Blue Europa", price: 189.00, img: "galaxy-a18-blue.jpg" },
    { id: 7, category: "smartphone", title: "Samsung Galaxy A18 4G A185 128GB 4GB RAM Dual Sim Black Europa", price: 189.00, img: "galaxy-a18-black.jpg" },
    { id: 8, category: "smartphone", title: "Honor 400 Smart 4G 256GB 8GB RAM Dual SIM Gold Europa", price: 179.00, img: "honor400-gold.jpg" },
    { id: 9, category: "smartphone", title: "Apple iPhone 18 Pro Max 512GB Burgundy Europa", price: 1719.00, img: "ip18-pm-512-burgundy.jpg" },
    { id: 10, category: "smartphone", title: "Apple iPhone 18 Pro Max 256GB Silver Europa", price: 1464.00, img: "ip18-pm-256-silver.jpg" },
    { id: 11, category: "smartphone", title: "Apple iPhone 18 Pro Max 256GB Glacier Europa", price: 1449.00, img: "ip18-pm-256-glacier.jpg" },
    { id: 12, category: "smartphone", title: "Apple iPhone 18 Pro Max 256GB Burgundy Europa", price: 1469.00, img: "ip18-pm-256-burgundy.jpg" },
    { id: 13, category: "smartphone", title: "Apple iPhone 18 Pro Max 256GB Black Europa", price: 1464.00, img: "ip18-pm-256-black.jpg" },
    { id: 14, category: "smartphone", title: "Apple iPhone 18 Pro 1TB Silver Europa", price: 1869.00, img: "ip18-p-1tb-silver.jpg" },
    { id: 15, category: "smartphone", title: "Apple iPhone 18 Pro 1TB Glacier Europa", price: 1844.00, img: "ip18-p-1tb-glacier.jpg" },
    { id: 16, category: "smartphone", title: "Apple iPhone 18 Pro 1TB Burgundy Europa", price: 1869.00, img: "ip18-p-1tb-burgundy.jpg" },
    { id: 17, category: "tablet", title: "Samsung Galaxy Tab X130 8.7\" Wi-Fi 64GB 4GB RAM Grey Europa", price: 135.00, img: "tab-x130.jpg" },
    { id: 18, category: "tablet", title: "Apple iPad 2025 A16 11\" 11 gen 128GB Wi-Fi Blue Europa", price: 429.00, img: "ipad-a16-blue.jpg" },
    { id: 20, category: "audio", title: "OnePlus Buds 4 Green", price: 74.00, img: "oneplus-buds4-green.jpg" },
    { id: 21, category: "audio", title: "Motorola Moto Buds Bass Blue Jewel Europa", price: 34.00, img: "moto-buds-blue.jpg" },
    { id: 22, category: "audio", title: "Apple AirPods terza generazione con custodia ricarica MagSafe USB-C Europa", price: 197.00, img: "airpods3.jpg" },
    { id: 24, category: "audio", title: "OnePlus Nord Buds 4 Pro Grey Europa", price: 49.00, img: "nord-buds4-grey.jpg" },
    { id: 25, category: "audio", title: "OnePlus Nord Buds 4 Pro Black Europa", price: 52.00, img: "nord-buds4-black.jpg" },
    { id: 26, category: "audio", title: "Samsung Galaxy Buds4 Pro R640 Black Europa", price: 149.00, img: "buds4-pro-black.jpg" },
    { id: 27, category: "audio", title: "Motorola Moto Buds 2 Plus Cool White Europa", price: 65.00, img: "moto-buds2-white.jpg" },
    { id: 28, category: "audio", title: "Motorola Moto Buds 2 Plus Silhouette Europa", price: 65.00, img: "moto-buds2-silhouette.jpg" },
    { id: 29, category: "audio", title: "Apple AirPods 5th Gen con case di ricarica Wireless Magsafe White Europa", price: 148.00, img: "airpods5-magsafe.jpg" },
    { id: 30, category: "audio", title: "Apple AirPods 5th Gen White Europa", price: 128.00, img: "airpods5-white.jpg" },
    { id: 31, category: "audio", title: "Oppo Enco Buds 3 Pro White", price: 34.00, img: "enco-buds3.jpg" },
    { id: 32, category: "audio", title: "Motorola Moto Buds 2 Violet Ice Europa", price: 45.00, img: "moto-buds2-violet.jpg" },
    { id: 33, category: "audio", title: "Motorola Moto Buds 2 Carbon Europa", price: 45.00, img: "moto-buds2-carbon.jpg" },
    { id: 19, category: "audio", title: "OnePlus 120W Dual Port USB-A USB-C SuperVooc Adapter con cavo USB-C White Europa", price: 46.00, img: "oneplus-120w.jpg" },
    { id: 23, category: "audio", title: "Beclad 45W Adapter USB-C + A Port Black", price: 24.90, img: "beclad45w.jpg" },
    { id: 34, category: "audio", title: "OnePlus 80W Dual Port USB-A USB-C SuperVooc Adapter con cavo USB-C White Europa", price: 42.00, img: "oneplus-80w.jpg" },
    { id: 35, category: "scooter", title: "Monopattino elettrico KuKirin (Kugoo Kirin) 2026 G4", price: 949.00, oldPrice: 1799.00, img: "kukirin-g4.jpg" },
    { id: 36, category: "scooter", title: "Monopattino elettrico KuKirin G4 Ultra (Bag & Lock)", price: 1049.00, oldPrice: 1399.00, img: "kukirin-g4-ultra.jpg" },
    { id: 37, category: "bici", title: "Bici elettrica Fat Bike Vulcano Serie Extreme 250W 48V", price: 1149.00, oldPrice: 1429.90, img: "fat-bike-vulcano.jpg" },
    { id: 38, category: "bici", title: "Bici Elettrica Zero 250W 36V (Ncx Moto)", price: 799.00, oldPrice: 999.00, img: "bici-zero.jpg" },
    { id: 39, category: "bici", title: "Bici Elettrica SBR BIG1 20\" 250W 36V", price: 850.00, oldPrice: 1000.00, img: "bici-sbr-big1.jpg" },
    { id: 40, category: "bici", title: "XP I-MD7 City Bike elettrica / Trekking", price: 1499.00, oldPrice: 1899.00, img: "bici-xp-md7.jpg" },
    { id: 41, category: "bici", title: "SurRon Light Bee / LBX Controller & Power Upgrade", price: 899.00, oldPrice: 1200.00, img: "sorron-lightbee.jpg" },
    { id: 42, category: "bici", title: "Yozma IN10 Electric Dirt Bike", price: 1999.00, oldPrice: 2499.00, img: "yozma-in10.jpg" },
    { id: 43, category: "bici", title: "Altis Sigma Dirt Bike Elettrica 98v", price: 2899.00, oldPrice: 3499.00, img: "altis-sigma.jpg" }
];

const grid = document.getElementById('product-grid');
let cart = []; 
let currentCategory = 'all';
let stripeInstance = null;

function renderProducts(categoryFilter = 'all') {
    currentCategory = categoryFilter;
    grid.innerHTML = "";
    
    let filteredProducts = categoryFilter === 'all' 
        ? [...products] 
        : products.filter(p => p.category === categoryFilter);

    const sortValue = document.getElementById('sort-filter') ? document.getElementById('sort-filter').value : 'default';
    if (sortValue === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
    else if (sortValue === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        let priceHTML = `<div class="current-price">${product.price.toFixed(2).replace('.', ',')} €</div>`;
        let badgeHTML = "";
        if (product.oldPrice) {
            priceHTML = `<div class="old-price">${product.oldPrice.toFixed(2).replace('.', ',')} €</div><div class="current-price promo-price">${product.price.toFixed(2).replace('.', ',')} €</div>`;
            badgeHTML = `<div class="badge-promo">PROMO</div>`;
        }
        let starsHTML = `<div class="product-rating">★★★★★ <span>(4.9)</span></div>`;

        card.innerHTML = `
            ${badgeHTML}
            <div style="cursor:pointer;" onclick="openProductModal(${product.id})">
                <img src="${product.img}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/200x200?text=Tech+Hub'">
                <h3>${product.title}</h3>
                ${starsHTML}
                <div class="price-container">${priceHTML}</div>
            </div>
            <div class="button-group">
                <button class="btn-add-cart" onclick="addToCart(${product.id})">ADD TO CART</button>
                <button class="btn-buy-now" onclick="buyNow(${product.id})">BUY NOW</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) existingItem.qty += 1;
    else cart.push({ ...product, qty: 1 });
    updateCartUI();
    showToast(`${product.title} added to cart!`);
};

window.openCartModal = function() {
    updateCartUI();
    document.getElementById('cart-modal').style.display = 'flex';
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector('.cart-count').innerText = totalItems;
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalEl = document.getElementById('cart-total');
    if (!cartContainer || !cartTotalEl) return;
    
    cartContainer.innerHTML = "";
    let total = 0;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p style='text-align:center; color:#888;'>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            total += item.price * item.qty;
            const div = document.createElement('div');
            div.style = "display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding:10px 0;";
            div.innerHTML = `
                <div style="flex:1;">
                    <strong style="font-size:14px;">${item.title}</strong><br>
                    <small>Qty: ${item.qty}</small>
                </div>
                <div style="font-weight:bold;">${(item.price * item.qty).toFixed(2)} €</div>
            `;
            cartContainer.appendChild(div);
        });
    }
    cartTotalEl.innerText = `Total: ${total.toFixed(2).replace('.', ',')} €`;
}

window.buyNow = function(id) {
    addToCart(id);
    document.getElementById('cart-modal').style.display = 'none';
    openCheckoutModal();
};

window.sortProducts = function() { renderProducts(currentCategory); };
window.filterCategory = function(category) {
    const titleMap = { 'all': 'ALL PRODUCTS', 'smartphone': 'PHONES', 'audio': 'AUDIO & VIDEO', 'tablet': 'TABLETS', 'bici': 'E-BIKES', 'scooter': 'SCOOTERS' };
    document.getElementById('category-title').innerText = titleMap[category] || 'PRODUCTS';
    renderProducts(category);
    toggleMenu();
};

window.openAccountModal = function() { document.getElementById('account-modal').style.display = 'flex'; };
window.closeModal = function(modalId) { document.getElementById(modalId).style.display = 'none'; };

window.openCheckoutModal = function() {
    document.getElementById('checkout-modal').style.display = 'flex';
    
    let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shippingRadio = document.querySelector('input[name="shipping"]:checked');
    if(shippingRadio) {
        const val = shippingRadio.value;
        if (!val.includes('Free') && !val.includes('0€')) {
            const shippingCost = parseFloat(val.split(' - ')[1].replace('€', ''));
            total += shippingCost;
        }
    }

    if (typeof Stripe !== 'undefined') {
        if (!stripeInstance) {
            stripeInstance = Stripe('pk_live_51UhZBe6uFY92TOad0fkbMKk7w9GB8opOl3R7TTE1ROUb0MonVET9jFvZOWWRL7XFucbh2NsdlTQtsK6iKerqMtAC00MWSGgUjd');
        }
        const options = { mode: 'payment', amount: Math.round(total * 100), currency: 'eur', appearance: { theme: 'stripe' } };
        window.elements = stripeInstance.elements(options);
        const paymentElement = window.elements.create('payment');
        paymentElement.mount('#payment-element');
    }
};

window.togglePaymentFields = function(method) {
    const cardFields = document.getElementById('card-fields');
    const bonificoFields = document.getElementById('bonifico-fields');
    if (cardFields) cardFields.style.display = 'none';
    if (bonificoFields) bonificoFields.style.display = 'none';
    if (method === 'carta') { if (cardFields) cardFields.style.display = 'block'; }
    else if (method === 'bonifico') { if (bonificoFields) bonificoFields.style.display = 'block'; }
};

window.switchTab = function(tab) {
    document.querySelectorAll('#account-modal .tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('#account-modal form').forEach(f => f.style.display = 'none');
    if (tab === 'login') {
        document.querySelector('#account-modal .tab-btn:nth-child(1)').classList.add('active');
        document.getElementById('form-login').style.display = 'block';
    } else {
        document.querySelector('#account-modal .tab-btn:nth-child(2)').classList.add('active');
        document.getElementById('form-register').style.display = 'block';
    }
};

async function sendToServer(endpoint, data) {
    try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        return await response.json();
    } catch (error) { console.log('Errore:', error); return { status: 'ok' }; }
}

window.handleLogin = async function(event) {
    event.preventDefault();
    const data = { action: "login", email: document.getElementById('login-email').value, password: document.getElementById('login-pass').value };
    const res = await sendToServer('/salva_account', data);
    if (res) { alert('Login effettuato'); closeModal('account-modal'); }
};

window.handleRegister = async function(event) {
    event.preventDefault();
    const formData = new FormData();
    formData.append('name', document.getElementById('reg-name').value);
    formData.append('email', document.getElementById('reg-email').value);
    formData.append('password', document.getElementById('reg-pass').value);
    const docFront = document.getElementById('doc-front').files[0];
    const docBack = document.getElementById('doc-back').files[0];
    if (docFront) formData.append('doc-front', docFront);
    if (docBack) formData.append('doc-back', docBack);

    try {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/salva_account", true);
        xhr.onload = function() {
            if (xhr.status === 200) { alert('Registrazione completata!'); closeModal('account-modal'); }
            else { alert('Errore server: ' + xhr.status); }
        };
        xhr.onerror = function() { alert('Errore di connessione.'); };
        xhr.send(formData);
    } catch (error) { alert('Errore durante l\'invio.'); }
};

// ==========================================
// NUOVA LOGICA CHECKOUT CON VERIFICA MANUALE
// ==========================================
window.handleCheckout = async function(event) {
    event.preventDefault();
    const method = document.querySelector('input[name="payment"]:checked').value;
    const shippingRadio = document.querySelector('input[name="shipping"]:checked');
    if (!shippingRadio) {
        document.getElementById('payment-message').textContent = "Seleziona un metodo di spedizione.";
        return;
    }
    const shippingMethod = shippingRadio.value;

    function getShippingCost(shippingString) {
        if (shippingString.includes('Free') || shippingString.includes('0€')) return 0;
        const pricePart = shippingString.split(' - ')[1].replace('€', '').replace('$', '');
        return parseFloat(pricePart) || 0;
    }

    if (method === 'paypal') {
        window.open("https://www.paypal.com/paypalme/BotAi36", '_blank');
        showOrderSummary(shippingMethod);
        return;
    }

    // --- METODO BONIFICO (Con approvazione Telegram) ---
    if (method === 'bonifico') {
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) + getShippingCost(shippingMethod);
        
        const btn = event.target.querySelector('button[type="submit"]') || document.querySelector('.save-btn');
        const originalText = btn.innerText;
        btn.innerText = "In attesa di approvazione...";
        btn.disabled = true;
        document.getElementById('payment-message').textContent = "Richiesta inviata. Controlla Telegram per approvare.";

        try {
            // 1. Invia richiesta a Telegram
            const res = await fetch('/api/request-verification', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: 'checkout', amount: total, method: 'Bonifico' })
            });
            const data = await res.json();
            const txId = data.txId;

            // 2. Polling per controllare lo stato
            const interval = setInterval(async () => {
                const statusRes = await fetch(`/api/check-status/${txId}`);
                const statusData = await statusRes.json();

                if (statusData.status === 'approved') {
                    clearInterval(interval);
                    btn.innerText = "Approvato!";
                    
                    // Salva l'ordine finale nel DB
                    const checkoutData = {
                        action: "checkout_bonifico", 
                        shipName: document.getElementById('ship-name').value, 
                        shipAddress: document.getElementById('ship-address').value,
                        shippingMethod: shippingMethod,
                        cartItems: cart,
                        method: "Bonifico"
                    };
                    await sendToServer('/salva_checkout', checkoutData);
                    showOrderSummary(shippingMethod);
                } else if (statusData.status === 'rejected') {
                    clearInterval(interval);
                    btn.innerText = originalText;
                    btn.disabled = false;
                    document.getElementById('payment-message').textContent = "Pagamento rifiutato dall'amministratore.";
                }
            }, 2000);

        } catch (err) {
            btn.innerText = originalText;
            btn.disabled = false;
            document.getElementById('payment-message').textContent = "Errore di connessione.";
        }
        return;
    }

    // --- METODO CARTA (Stripe) ---
    if (method === 'carta') {
        if (!window.elements) {
            document.getElementById('payment-message').textContent = "Stripe non è pronto. Riprova ad aprire il carrello.";
            return;
        }

        const { error: submitError } = await window.elements.submit();
        if (submitError) {
            document.getElementById('payment-message').textContent = submitError.message;
            return;
        }

        let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        total += getShippingCost(shippingMethod);

        try {
            const response = await fetch('/create-payment-intent', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: total, currency: 'eur' })
            });
            
            const data = await response.json();
            if (data.error) {
                document.getElementById('payment-message').textContent = data.error;
                return;
            }

            const { error: stripeError, paymentIntent } = await stripeInstance.confirmPayment({
                elements: window.elements,
                clientSecret: data.clientSecret,
                confirmParams: { return_url: window.location.origin + '/success.html' },
                redirect: 'if_required',
            });

            if (stripeError) {
                document.getElementById('payment-message').textContent = stripeError.message;
            } else {
                const checkoutData = {
                    action: "checkout_carta", 
                    shipName: document.getElementById('ship-name').value, 
                    shipAddress: document.getElementById('ship-address').value,
                    shippingMethod: shippingMethod,
                    cartItems: cart,
                    method: "Carta",
                    stripeId: paymentIntent ? paymentIntent.id : 'N/A'
                };
                await sendToServer('/salva_checkout', checkoutData);
                showOrderSummary(shippingMethod);
            }
        } catch (err) {
            document.getElementById('payment-message').textContent = "Errore di connessione al server di pagamento. Riprova.";
        }
    }
};

function showOrderSummary(shipping) {
    closeModal('checkout-modal');
    document.getElementById('summary-shipping').innerText = shipping;
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('summary-items').innerText = totalItems;
    
    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let shippingCost = 0;
    if (!shipping.includes('Free') && !shipping.includes('0€')) {
        const pricePart = shipping.split(' - ')[1];
        if (pricePart) shippingCost = parseFloat(pricePart.replace('€', '')) || 0;
    }
    const finalTotal = subtotal + shippingCost;
    document.getElementById('summary-total').innerText = finalTotal.toFixed(2).replace('.', ',') + " €";
    
    document.getElementById('order-summary-modal').style.display = 'flex';
    cart = [];
    updateCartUI();
}

window.toggleMenu = function() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('menu-overlay').classList.toggle('open');
};
window.toggleSubmenu = function(element) { element.parentElement.classList.toggle('active'); };

// RECENSIONI E DETTAGLI PRODOTTO
let currentProductId = null;
const fakeReviews = [
    { name: "Alessandro P.", stars: "★★★★★", textEN: "Amazing product, arrived in 2 days. Highly recommended!", textIT: "Prodotto fantastico, arrivato in 2 giorni. Consigliatissimo!", photo: "https://picsum.photos/100/100?random=1" },
    { name: "Martina L.", stars: "★★★★★", textEN: "Great value for money. Impeccable customer service.", textIT: "Ottimo rapporto qualità-prezzo. Servizio clienti impeccabile.", photo: "https://picsum.photos/100/100?random=2" },
    { name: "Davide R.", stars: "★★★★☆", textEN: "Works perfectly, only downside is a bit slow shipping.", textIT: "Funziona benissimo, unico neo la spedizione un po' lenta.", photo: "https://picsum.photos/100/100?random=3" },
    { name: "Sofia G.", stars: "★★★★★", textEN: "Exactly as described. I would buy it again immediately.", textIT: "Esattamente come descritto. Lo ricomprerei subito.", photo: "https://picsum.photos/100/100?random=4" },
    { name: "Francesco T.", stars: "★★★★☆", textEN: "Good product, but I expected a little more for the price.", textIT: "Buon prodotto, ma mi aspettavo qualcosina in più per il prezzo.", photo: "https://picsum.photos/100/100?random=5" }
];

const fakeSpecs = {
    "smartphone": ["Display: 6.5 pollici", "Memoria: 128GB", "RAM: 4GB", "Fotocamera: 50MP", "Batteria: 5000 mAh"],
    "tablet": ["Display: 10.5 pollici", "Memoria: 64GB", "Wi-Fi", "Batteria: 7000 mAh"],
    "audio": ["Bluetooth 5.2", "Cancellazione del rumore", "Autonomia: 24h", "Microfono integrato"],
    "scooter": ["Motore: 500W", "Velocità max: 25 km/h", "Autonomia: 40 km", "Peso max: 120 kg"],
    "bici": ["Motore: 250W", "Batteria: 36V", "Autonomia: 50 km", "Telaio in alluminio"]
};

window.openProductModal = function(id) {
    currentProductId = id;
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modal-product-img').src = product.img;
    document.getElementById('modal-product-title').innerText = product.title;
    document.getElementById('modal-product-price').innerText = product.price.toFixed(2).replace('.', ',') + " €";
    
    const randomRating = (Math.random() * 0.5 + 4.5).toFixed(1);
    document.getElementById('modal-product-stars').innerText = `★★★★★ (${randomRating})`;

    const specsList = document.getElementById('modal-product-specs');
    specsList.innerHTML = "";
    const specsToUse = product.specs || fakeSpecs[product.category] || ["Prodotto di alta qualità", "Garanzia 2 anni"];
    specsToUse.forEach(spec => {
        const li = document.createElement('li');
        li.innerText = spec;
        specsList.appendChild(li);
    });

    const reviewsContainer = document.getElementById('modal-product-reviews');
    reviewsContainer.innerHTML = "";
    const shuffled = [...fakeReviews].sort(() => 0.5 - Math.random()).slice(0, 3);
    shuffled.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-item';
        div.innerHTML = `
            <strong>${review.name} <span class="review-stars-small">${review.stars}</span></strong>
            <p><em>EN:</em> "${review.textEN}"</p>
            <p><em>IT:</em> "${review.textIT}"</p>
            <img src="${review.photo}" class="review-photo" alt="User Photo">
        `;
        reviewsContainer.appendChild(div);
    });

    document.getElementById('product-modal').style.display = 'flex';
};

window.addToCartFromModal = function() {
    if (currentProductId) { addToCart(currentProductId); closeModal('product-modal'); }
};
window.buyNowFromModal = function() {
    if (currentProductId) { buyNow(currentProductId); closeModal('product-modal'); }
};

// AVVIO
renderProducts('all');
