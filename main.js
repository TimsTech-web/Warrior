 // Newsletter Handler
        function handleNewsletter(e) {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value.trim();
            if (!email) {
                showToast('Please enter a valid email address.');
                return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address.');
                return;
            }
            showToast('Welcome to the Warriors Circle! Check your inbox for confirmation.');
            document.getElementById('newsletterEmail').value = '';
        }

        // Products Data
        const formatCurrency = (value) => new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            maximumFractionDigits: 0
        }).format(value);

        const products = [
            {
                id: 1,
                name: "Warrior Silicon Tank Top",
                price: 47000,
                description: "Premium heavyweight cotton blend with embroidered logo",
                image: "img/TankAsh.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 0
            },
            {
                id: 2,
                name: "Warrior Silicon Tank Top",
                price: 47000,
                description: "Soft-touch organic cotton with signature print",
                image: "img/TankBlack.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 0
            },
            {
                id: 3,
                name: "Visor Shield",
                price: 30000,
                description: "Water-resistant tactical jacket with multiple pockets",
                image: "img/visor.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 8
            },
            {
                id: 4,
                name: "Visor Shield",
                price: 30000,
                description: "Tapered fit with reflective stripe details",
                image: "img/visor1.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 16
            },
            {
                id: 5,
                name: "Wrathful Warrior Tee",
                price: 70000,
                description: "Limited edition high-top with premium leather",
                image: "img/wrathful.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 0
            },
            {
                id: 6,
                name: "Wrathful Warrior Tee",
                price: 70000,
                description: "Limited edition high-top with premium leather",
                image: "img/wrathful2.jpg",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 0
            },
            {
                id: 7,
                name: "Rustle Armless",
                price: 80000,
                description: "Limited edition high-top with premium leather",
                image: "img/5a59662e-0cd4-4ea6-b81d-dee13a66b507.png",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 9
            },
            {
                id: 9,
                name: "Rustle Armless",
                price: 80000,
                description: "Limited edition high-top with premium leather",
                image: "img/053b54ef-0950-4c34-bcdd-985094ba0db2.png",
                badge: "In Stock",
                sizes: ["L", "XL", "XXL"],
                quantity: 9
            },
        ];

        let cart = [];
        let selectedPaymentMethod = null;
        const receiptEmail = 'warrior.ng04@gmail.com';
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

    // Create a temporary clickable overlay so iOS recognizes user gesture
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(26,26,26,0.92);backdrop-filter:blur(12px);z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:20px;padding:20px;';
    overlay.innerHTML = `
        <h3 style="color:#FFD700;font-family:Orbitron,sans-serif;font-size:1.5rem;text-align:center;">Order Confirmed!</h3>
        <p style="color:#fff;text-align:center;max-width:400px;line-height:1.6;">Send your receipt to complete your order.</p>
        <a href="${whatsappUrl}" style="background:#25D366;color:#fff;padding:16px 40px;border-radius:50px;text-decoration:none;font-weight:700;font-size:1.1rem;display:flex;align-items:center;gap:10px;transition:all 0.3s ease;" onmouseover="this.style.background='#1ebe52'" onmouseout="this.style.background='#25D366'">
            <i class="fab fa-whatsapp"></i> Send via WhatsApp
        </a>
        <a href="${emailUrl}" style="background:var(--accent-secondary);color:#fff;padding:16px 40px;border-radius:50px;text-decoration:none;font-weight:700;font-size:1.1rem;display:flex;align-items:center;gap:10px;transition:all 0.3s ease;" onmouseover="this.style.background='#0404f4'" onmouseout="this.style.background='#030398'">
            <i class="fas fa-envelope"></i> Send via Email
        </a>
        <button onclick="this.parentElement.remove(); document.body.style.overflow=''; location.reload();" style="background:transparent;color:rgba(255,255,255,0.6);border:1px solid rgba(255,255,255,0.2);padding:12px 30px;border-radius:50px;cursor:pointer;margin-top:10px;transition:all 0.3s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)';this.style.color='#fff'" onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,0.6)'">Return to Home</button>
    `;
    document.body.style.overflow = 'hidden';
    document.body.appendChild(overlay);
    }

        // Initialize
        window.addEventListener('load', () => {
            const loader = document.getElementById('loader');
            const countdown = document.getElementById('loaderCountdown');
            let countdownValue = 3;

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
            grid.innerHTML = products.map((product, index) => {
                const delayClass = `delay-${(index % 6) + 1}`;
                const isOutOfStock = product.quantity <= 0;
                const badgeClass = isOutOfStock ? 'product-badge out-of-stock' : 'product-badge';
                const badgeText = isOutOfStock ? 'Sold Out' : product.badge;
                const cardClass = isOutOfStock ? 'product-card out-of-stock reveal ' + delayClass : 'product-card reveal ' + delayClass;
                const btnDisabled = isOutOfStock ? 'disabled' : '';
                const selectDisabled = isOutOfStock ? 'disabled' : '';
                const btnClick = isOutOfStock ? '' : `onclick="addToCart(${product.id})"`;
                return `
                <div class="${cardClass}" role="button" tabindex="0">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        ${badgeText ? `<span class="${badgeClass}">${badgeText}</span>` : ''}
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-meta">
                            <label class="product-spec" for="size-${product.id}">Select size</label>
                            <select id="size-${product.id}" class="size-select" data-product-id="${product.id}" ${selectDisabled}>
                                ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                            </select>
                        </div>
                        <div class="product-footer">
                            <span class="price">${formatCurrency(product.price)}</span>
                            <button class="add-to-cart" ${btnClick} ${btnDisabled} aria-label="Add ${product.name} to cart">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `}).join('');
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            if (product.quantity <= 0) {
                showToast('This item is out of stock.');
                return;
            }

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

        // Video Controls
        function playVideo() {
            const video = document.querySelector('.video-wrapper video');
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
            const slideElements = Array.from(document.querySelectorAll(`#${carouselId} .hero-slide`));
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

        function closeMobileMenu() {
            const overlay = document.getElementById('mobileNavOverlay');
            const menu = document.getElementById('mobileNav');
            overlay?.classList.remove('active');
            menu?.classList.remove('active');
        }

        function initScrollReveal() {
            const revealSelectors = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
            revealSelectors.forEach(selector => {
                const items = document.querySelectorAll(selector);
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

                items.forEach(item => observer.observe(item));
            });
        }

        function toggleMobileMenu() {
            const overlay = document.getElementById('mobileNavOverlay');
            const menu = document.getElementById('mobileNav');
            overlay.classList.toggle('active');
            menu.classList.toggle('active');
        }

        window.addEventListener('scroll', () => {
            const whatsappChat = document.getElementById('whatsappChat');
            if (window.scrollY > 300) {
                whatsappChat.classList.add('show');
            } else {
                whatsappChat.classList.remove('show');
            }
        });

        window.addEventListener('load', () => {
            initCarousel('heroCarousel', 'heroCarouselDots', 4500);
            initScrollReveal();
        });