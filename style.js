
        // Products Data
        const formatCurrency = (value) => new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            maximumFractionDigits: 0
        }).format(value);

        const products = [
            {
                id: 1,
                name: "Warrior Silicon Tank Top" ,
                price: 47000,
                description: "Premium heavyweight cotton blend with embroidered logo",
                image: "img/TankAsh.jpg",
                badge: "Available",
                sizes: ["L", "XL", "XXL"],
                 quantity: 22
            },
            {
                id: 2,
                name: "Warrior Silicon Tank Top",
                price: 47000,
                description: "Soft-touch organic cotton with signature print",
                image: "img/TankBlack.jpg",
                badge: "Available",
                sizes: ["L", "XL", "XXL"],
                quantity: 22
            },
            {
                id: 3,
                name: "Visor Shield",
                price: 30000,
                description: "Water-resistant tactical jacket with multiple pockets",
                image: "img/visor.jpg",
                badge: "Available",
                sizes: ["L", "XL", "XXL"],
                quantity: 8
            },
         
            {
                id: 4,
                name: "Visor Shield",
                price: 30000,
                description: "Tapered fit with reflective stripe details",
                image: "img/visor1.jpg",
                badge: "Available",
                sizes: ["L", "XL", "XXL"],
                quantity: 16
            },
            {
                id: 5,
                name: "Wrathful Warrior Tee",
                price: 70000,
                description: "Limited edition high-top with premium leather",
                image: "img/wrathful.jpg",
                badge: "Limited",
                sizes: ["L", "XL", "XXL"],
                quantity: 9
            },
            {
                id: 6,
                name: "Wrathful Warrior Tee",
                price: 70000,
                description: "Limited edition high-top with premium leather",
                image: "img/wrathful2.jpg",
                badge: "Available",
                sizes: ["L", "XL", "XXL"],
                quantity: 9
            },
       
        ];

        let cart = [];
        let selectedPaymentMethod = null;
        const receiptEmail = 'support@warriorsstreetwear.com';
        const receiptPhoneNumber = '2348152555213';

        function buildReceiptMessage(name, phone, address, city, note) {
            const items = cart.map(item => `• ${item.name} (${item.size}) x${item.quantity} — ${formatCurrency(item.price * item.quantity)}`).join('\n');
            const total = formatCurrency(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));

            return `Hello Warriors Streetwear,\n\nPayment confirmed for a new order.\n\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}, ${city}\nDelivery Note: ${note || 'None'}\n\nItems:\n${items}\n\nTotal: ${total}\n\nThank you for shopping with THE WARRIORS.`;
        }

        function sendReceiptToChannels(message) {
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${receiptPhoneNumber}?text=${encodedMessage}`;
            const emailUrl = `mailto:${receiptEmail}?subject=${encodeURIComponent('Payment Confirmation Receipt - Warriors Streetwear')}&body=${encodedMessage}`;

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            window.location.href = emailUrl;
        }

        // Initialize
        window.addEventListener('load', () => {
            const loader = document.getElementById('loader');
            const countdown = document.getElementById('loaderCountdown');
            const heroVideo = document.querySelector('.hero-video');
            let countdownValue = 3;

            if (heroVideo) {
                heroVideo.setAttribute('autoplay', '');
                heroVideo.setAttribute('loop', '');
                heroVideo.setAttribute('muted', '');
                heroVideo.play().catch(() => {});
            }

            countdown.textContent = countdownValue;

            const countdownInterval = setInterval(() => {
                countdownValue -= 1;
                if (countdownValue > 0) {
                    countdown.textContent = countdownValue;
                } else {
                    countdown.textContent = 'Go';
                    clearInterval(countdownInterval);
                }
            }, 1000);

            setTimeout(() => {
                loader.classList.add('hidden');
            }, 3000);
            
            renderProducts();

            // On small screens, avoid heavy autoplay and reduce video preload
            if (window.innerWidth <= 720 && heroVideo) {
                try {
                    heroVideo.pause();
                    heroVideo.removeAttribute('autoplay');
                    heroVideo.preload = 'metadata';
                } catch (e) {}
            }
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Render Products
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            grid.innerHTML = products.map(product => `
                <div class="product-card" onclick="openProductQuickView(${product.id})" role="button" tabindex="0">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy"
                             srcset="${product.image} 1x"
                             sizes="(max-width:480px) 100vw, (max-width:1024px) 50vw, 33vw">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-meta">
                            <label class="product-spec" for="size-${product.id}">Select size</label>
                            <select id="size-${product.id}" class="size-select" data-product-id="${product.id}">
                                ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                            </select>
                        </div>
                        <div class="product-footer">
                            <span class="price">${formatCurrency(product.price)}</span>
                            <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})" aria-label="Add ${product.name} to cart">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Quick view modal
        function openProductQuickView(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const modal = document.getElementById('productModal');
            const container = document.getElementById('productModalContent');

            container.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p style="color:rgba(255,255,255,0.85)">${product.description}</p>
                    <div style="margin:12px 0"><strong>Price:</strong> <span class="price">${formatCurrency(product.price)}</span></div>
                    <label style="display:block;margin-bottom:8px">Choose size</label>
                    <select id="quickSize" class="size-select">
                        ${product.sizes.map(s => `<option value="${s}">${s}</option>`).join('')}
                    </select>
                    <div style="margin-top:12px;display:flex;gap:10px;align-items:center">
                        <button class="btn btn-primary" onclick="(function(){ const size = document.getElementById('quickSize').value; event.stopPropagation(); addToCartWithSize(${product.id}, size); closeProductQuickView(); })()">Add to Cart</button>
                        <button class="btn btn-secondary" onclick="event.stopPropagation(); closeProductQuickView()">Close</button>
                    </div>
                </div>
            `;

            modal.classList.add('active');
        }

        function closeProductQuickView() {
            const modal = document.getElementById('productModal');
            modal.classList.remove('active');
        }

        function addToCartWithSize(productId, size) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const currentCartQty = cart.reduce((sum, item) => sum + (item.id === productId ? item.quantity : 0), 0);
            if (product.quantity - currentCartQty <= 0) {
                showToast('This item is out of stock.');
                return;
            }

            const existingItem = cart.find(item => item.id === productId && item.size === size);
            if (existingItem) existingItem.quantity++;
            else cart.push({ ...product, size: size, quantity: 1 });

            updateCart();
            showToast(`${product.name} (${size}) added to cart!`);
        }

        // Close quick view when overlay clicked
        document.getElementById('productModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeProductQuickView();
        });

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const sizeSelect = document.querySelector(`.size-select[data-product-id="${productId}"]`);
            const selectedSize = sizeSelect ? sizeSelect.value : product.sizes[0];
            const currentCartQty = cart.reduce((sum, item) => sum + (item.id === productId ? item.quantity : 0), 0);

            if (product.quantity - currentCartQty <= 0) {
                showToast('This item is out of stock.');
                return;
            }

            const existingItem = cart.find(item => item.id === productId && item.size === selectedSize);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, size: selectedSize, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} (${selectedSize}) added to cart!`);
        }

        // Update Cart
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            cartCount.textContent = totalItems;
            cartTotal.textContent = formatCurrency(totalPrice);
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-bag"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>${formatCurrency(item.price)}</p>
                            <p class="cart-item-size">Size: ${item.size}</p>
                            <div class="quantity-control">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }

        // Update Quantity
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                const product = products.find(p => p.id === productId);
                const currentQtyInCart = cart.reduce((sum, cartItem) => sum + (cartItem.id === productId ? cartItem.quantity : 0), 0);
                const projectedQty = currentQtyInCart + change;

                if (change > 0 && product && projectedQty > product.quantity) {
                    showToast(`Only ${product.quantity} available in stock.`);
                    return;
                }

                item.quantity += change;
                if (item.quantity <= 0) {
                    cart = cart.filter(cartItem => cartItem.id !== productId || cartItem.size !== item.size);
                }
                updateCart();
            }
        }

        // Toggle Cart
        function toggleCart() {
            document.getElementById('cartSidebar').classList.toggle('active');
        }

        // Scroll to Section
        function scrollToSection(id) {
            document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
        }

        function initParallax() {
            const heroItems = document.querySelectorAll('.floating-item');
            window.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 12;
                const y = (e.clientY / window.innerHeight - 0.5) * 12;

                heroItems.forEach((item, index) => {
                    const depth = (index + 1) * 3;
                    item.style.transform = `translate3d(${x / depth}px, ${y / depth}px, 0)`;
                });
            });
        }

        // Video Controls
        function playVideo() {
            const video = document.getElementById('introVideo');
            const overlay = document.getElementById('videoOverlay');
            
            video.play();
            overlay.classList.add('hidden');
            
            video.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                    overlay.classList.remove('hidden');
                }
            });
        }

        // Payment Modal
        function openPaymentModal() {
            if (cart.length === 0) {
                showToast('Your cart is empty!');
                return;
            }
            document.getElementById('paymentModal').classList.add('active');
            document.getElementById('cartSidebar').classList.remove('active');
            selectPayment('bank');
        }

        function closePaymentModal() {
            document.getElementById('paymentModal').classList.remove('active');
            resetPaymentForm();
        }

        function selectPayment(method) {
            selectedPaymentMethod = method;

            document.getElementById('bankOption').classList.remove('selected');
            document.getElementById('bankForm').classList.remove('active');

            if (method === 'bank') {
                document.getElementById('bankOption').classList.add('selected');
                document.getElementById('bankForm').classList.add('active');
            }
        }

        function resetPaymentForm() {
            selectedPaymentMethod = null;
            document.getElementById('bankOption').classList.remove('selected');
            document.getElementById('bankForm').classList.remove('active');

            document.getElementById('deliveryName').value = '';
            document.getElementById('deliveryPhone').value = '';
            document.getElementById('deliveryAddress').value = '';
            document.getElementById('deliveryCity').value = '';
            document.getElementById('deliveryNote').value = '';
        }

        function processPayment(method) {
            if (method !== 'bank') {
                showToast('Card payments are currently unavailable.');
                return;
            }

            const name = document.getElementById('deliveryName').value.trim();
            const phone = document.getElementById('deliveryPhone').value.trim();
            const address = document.getElementById('deliveryAddress').value.trim();
            const city = document.getElementById('deliveryCity').value.trim();
            const note = document.getElementById('deliveryNote').value.trim();

            if (!name || !phone || !address || !city) {
                showToast('Please fill in your delivery details');
                return;
            }

            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                cart.forEach(item => {
                    const product = products.find(p => p.id === item.id);
                    if (product) {
                        product.quantity = Math.max(0, product.quantity - item.quantity);
                    }
                });

                const receiptMessage = buildReceiptMessage(name, phone, address, city, note);
                sendReceiptToChannels(receiptMessage);

                closePaymentModal();
                cart = [];
                renderProducts();
                updateCart();
                showToast('Payment received! A receipt has been sent to WhatsApp and email.');
            }, 1800);
        }

        // Copy to Clipboard
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied to clipboard!');
            });
        }

        // Toast Notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            
            toastMessage.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Close modal on overlay click
        document.getElementById('paymentModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                closePaymentModal();
            }
        });

        function initCarousel(carouselId, dotContainerId, interval = 4000) {
            const slideElements = Array.from(document.querySelectorAll(`#${carouselId} .hero-slide, #${carouselId} .slide`));
            const dots = document.getElementById(dotContainerId);
            if (!slideElements.length || !dots) return;

            let currentIndex = 0;

            slideElements.forEach((slide, index) => {
                const dot = document.createElement('button');
                dot.addEventListener('click', () => setSlide(index));
                dots.appendChild(dot);
            });

            const dotButtons = Array.from(dots.children);

            function setSlide(index) {
                slideElements.forEach((slide, i) => {
                    slide.classList.toggle('active', i === index);
                });
                dotButtons.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
                currentIndex = index;
            }

            function nextSlide() {
                setSlide((currentIndex + 1) % slideElements.length);
            }

            setSlide(0);
            return setInterval(nextSlide, interval);
        }

        function createIntroControls() {
            const prev = document.getElementById('introPrev');
            const next = document.getElementById('introNext');
            const slides = Array.from(document.querySelectorAll('#introSlideshow .slide'));
            const dots = Array.from(document.querySelectorAll('#introDots button'));
            if (!prev || !next || !slides.length || !dots.length) return;

            let current = 0;
            function update() {
                slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
                dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
            }

            prev.addEventListener('click', () => {
                current = (current - 1 + slides.length) % slides.length;
                update();
            });

            next.addEventListener('click', () => {
                current = (current + 1) % slides.length;
                update();
            });
        }

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    closeMobileMenu();
                }
            });
        });

        window.addEventListener('load', () => {
            initCarousel('heroCarousel', 'heroCarouselDots', 4500);
            initCarousel('introSlideshow', 'introDots', 6000);
            createIntroControls();
            initScrollReveal();
            initParallax();
            attachResponsiveImageFallbacks();
            initLowDataToggle();
            initBreakpointOverlay();
        });

        // Adds fallback responsive srcset if smaller versions are available in an /image/small/ folder
        function attachResponsiveImageFallbacks() {
            document.querySelectorAll('.product-image img').forEach(img => {
                const src = img.getAttribute('src');
                if (!src) return;
                // heuristic: if same-named files exist in image/small or image/medium, we could add them
                // since we can't create assets here, we just ensure sizes is present and lazy is set
                if (!img.getAttribute('sizes')) img.setAttribute('sizes', '(max-width:480px) 100vw, 50vw');
                if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
            });
        }

        // Low-data mode: toggle, persist, and apply fallbacks
        function initLowDataToggle() {
            const btn = document.getElementById('lowDataToggle');
            const current = localStorage.getItem('lowDataMode') === 'true';
            applyLowDataMode(current);

            btn.addEventListener('click', () => {
                const enabled = document.body.getAttribute('data-low-data') === 'true';
                applyLowDataMode(!enabled);
            });
        }

        function applyLowDataMode(enabled) {
            if (enabled) {
                document.body.setAttribute('data-low-data', 'true');
                localStorage.setItem('lowDataMode', 'true');
                // pause and hide videos, replace with poster images where possible
                document.querySelectorAll('video').forEach(v => {
                    try { v.pause(); v.style.display = 'none'; }
                    catch (e) {}
                });

                // attempt to swap images for small versions via a best-effort approach
                document.querySelectorAll('img').forEach(img => {
                    const src = img.getAttribute('src');
                    if (!src) return;
                    const smallSrc = src.replace(/image\//, 'image/small/');
                    if (smallSrc === src) return;
                    const test = new Image();
                    test.onload = () => { img.src = smallSrc; };
                    test.onerror = () => {}; // fallback to existing src
                    test.src = smallSrc;
                });
            } else {
                document.body.removeAttribute('data-low-data');
                localStorage.removeItem('lowDataMode');
                // show videos again (they may not autoplay on mobile)
                document.querySelectorAll('video').forEach(v => { try { v.style.display = ''; } catch (e) {} });
                // no easy way to restore original src if swapped; page reload recommended
            }
        }

        // Breakpoint overlay helper
        function initBreakpointOverlay() {
            const overlay = document.getElementById('breakpointOverlay');
            function update() {
                const w = window.innerWidth;
                let bp = 'desktop';
                if (w <= 360) bp = 'xs';
                else if (w <= 420) bp = 's';
                else if (w <= 480) bp = 'sm';
                else if (w <= 768) bp = 'md';
                else if (w <= 1024) bp = 'lg';
                overlay.textContent = `${w}px — ${bp}`;
            }

            update();
            window.addEventListener('resize', update);

            // toggle overlay with 'b' key
            window.addEventListener('keydown', (e) => {
                if (e.key.toLowerCase() === 'b' && (e.ctrlKey || e.metaKey)) {
                    const hidden = overlay.hasAttribute('hidden');
                    if (hidden) overlay.removeAttribute('hidden'); else overlay.setAttribute('hidden', '');
                }
            });
        }

        function closeMobileMenu() {
            const overlay = document.getElementById('mobileNavOverlay');
            const menu = document.getElementById('mobileNav');
            overlay?.classList.remove('active');
            menu?.classList.remove('active');
        }

        function initScrollReveal() {
            const revealItems = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.2 });

            revealItems.forEach(item => observer.observe(item));
        }

        function toggleMobileMenu() {
            const overlay = document.getElementById('mobileNavOverlay');
            const menu = document.getElementById('mobileNav');

            overlay.classList.toggle('active');
            menu.classList.toggle('active');
        }

        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        window.addEventListener('scroll', () => {
            const backToTop = document.getElementById('backToTop');
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
    