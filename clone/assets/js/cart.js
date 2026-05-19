// Zomato Cart Logic

// Initialize cart from LocalStorage or empty array
function getCart() {
    return JSON.parse(localStorage.getItem('zomato_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('zomato_cart', JSON.stringify(cart));
    if (window.updateCartBadge) window.updateCartBadge();
}

function addToCart(restaurantId, itemId) {
    // Find restaurant and item from global data
    const restaurant = restaurants.find(r => r.id === restaurantId);
    const itemData = menuItems[restaurantId].find(m => m.id === itemId);
    
    if (!restaurant || !itemData) return;
    
    let cart = getCart();
    
    // Check if item already exists in cart
    const existingIndex = cart.findIndex(c => c.itemId === itemId && c.restaurantId === restaurantId);
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            itemId: itemData.id,
            name: itemData.name,
            price: itemData.price,
            image: itemData.image,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            quantity: 1
        });
    }
    
    saveCart(cart);
    if (window.showToast) window.showToast(`${itemData.name} added to cart!`);
}

function updateQuantity(itemId, change) {
    let cart = getCart();
    const index = cart.findIndex(c => c.itemId === itemId);
    
    if (index > -1) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        saveCart(cart);
        renderCart(); // Automatically re-render if on cart page
    }
}

function removeFromCart(itemId) {
    let cart = getCart();
    cart = cart.filter(c => c.itemId !== itemId);
    saveCart(cart);
    renderCart();
}

function getGroupedCart() {
    const cart = getCart();
    const grouped = {};
    
    cart.forEach(item => {
        if (!grouped[item.restaurantId]) {
            grouped[item.restaurantId] = {
                restaurantId: item.restaurantId,
                restaurantName: item.restaurantName,
                items: [],
                subtotal: 0
            };
        }
        grouped[item.restaurantId].items.push(item);
        grouped[item.restaurantId].subtotal += (item.price * item.quantity);
    });
    
    return grouped;
}

// Function to render the cart page UI (called if on cart.html)
function renderCart() {
    const cartContainer = document.getElementById('cartContainer');
    const orderSummaryContainer = document.getElementById('orderSummary');
    if (!cartContainer || !orderSummaryContainer) return;

    const groupedCart = getGroupedCart();
    const vendorIds = Object.keys(groupedCart);
    
    if (vendorIds.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem 1rem;">
                <i class="fa-solid fa-cart-arrow-down" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h2>Your cart is empty</h2>
                <p style="color: var(--text-light); margin-bottom: 2rem;">Looks like you haven't added anything yet.</p>
                <a href="../index.html" class="btn btn-primary">Browse Restaurants</a>
            </div>
        `;
        orderSummaryContainer.style.display = 'none';
        return;
    }
    
    orderSummaryContainer.style.display = 'block';

    // RENDER CART GROUPED BY RESTAURANT (Zomato MAGIC)
    let cartHTML = '';
    let grandTotal = 0;
    
    // Add delivery note if multiple
    if (vendorIds.length > 1) {
        cartHTML += `
            <div style="background-color: rgba(247, 183, 49, 0.1); border: 1px solid var(--warning-color); padding: 15px; border-radius: var(--radius-sm); margin-bottom: 20px; display: flex; align-items: center; gap: 15px;">
                <i class="fa-solid fa-truck-fast" style="color: var(--warning-color); font-size: 1.5rem;"></i>
                <div>
                    <strong>Multiple Deliveries 🚚🚚</strong>
                    <p style="font-size: 0.85rem; color: var(--text-light); margin: 0;">You are ordering from Multiple Restaurants. Items will arrive in separate deliveries.</p>
                </div>
            </div>
        `;
    } else {
        cartHTML += `
            <div style="background-color: rgba(32, 191, 107, 0.1); border: 1px solid var(--success-color); padding: 15px; border-radius: var(--radius-sm); margin-bottom: 20px; display: flex; align-items: center; gap: 15px;">
                <i class="fa-solid fa-truck" style="color: var(--success-color); font-size: 1.5rem;"></i>
                <div>
                    <strong>Single Delivery 🚚</strong>
                    <p style="font-size: 0.85rem; color: var(--text-light); margin: 0;">Your entire order will arrive together.</p>
                </div>
            </div>
        `;
    }

    vendorIds.forEach(vid => {
        const vendor = groupedCart[vid];
        grandTotal += vendor.subtotal;
        
        cartHTML += `
            <div class="glass" style="padding: 20px; border-radius: var(--radius-md); margin-bottom: 20px;">
                <h3 style="border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 15px; font-size: 1.2rem;">
                    <i class="fa-solid fa-store" style="color: var(--primary-color); margin-right: 10px;"></i> ${vendor.restaurantName}
                </h3>
                <div class="cart-items-list">
        `;
        
        vendor.items.forEach(item => {
            cartHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px dashed var(--border-color);">
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: var(--radius-sm);">
                        <div>
                            <h4 style="font-size: 1rem; margin-bottom: 5px;">${item.name}</h4>
                            <span style="font-weight: 600; color: var(--text-light);">₹${item.price.toFixed(2)}</span>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="display: flex; align-items: center; background: var(--bg-color); border-radius: var(--radius-pill); padding: 5px 10px;">
                            <button onclick="updateQuantity('${item.itemId}', -1)" style="border: none; background: none; font-size: 1.2rem; cursor: pointer; color: var(--primary-color); width: 25px;">-</button>
                            <span style="font-weight: 600; width: 25px; text-align: center;">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.itemId}', 1)" style="border: none; background: none; font-size: 1.2rem; cursor: pointer; color: var(--primary-color); width: 25px;">+</button>
                        </div>
                        <strong style="min-width: 60px; text-align: right;">₹${(item.price * item.quantity).toFixed(2)}</strong>
                        <button onclick="removeFromCart('${item.itemId}')" style="background: rgba(226, 55, 68, 0.1); border: 1px solid var(--danger-color); color: var(--danger-color); cursor: pointer; font-size: 0.85rem; padding: 6px 14px; border-radius: var(--radius-pill); font-weight: 700; display: flex; align-items: center; gap: 6px; transition: all 0.2s;" onmouseover="this.style.background='var(--danger-color)'; this.style.color='white';" onmouseout="this.style.background='rgba(226, 55, 68, 0.1)'; this.style.color='var(--danger-color)';"><i class="fa-regular fa-trash-can"></i> Remove</button>
                    </div>
                </div>
            `;
        });
        
        cartHTML += `
                </div>
                <div style="text-align: right; margin-top: 15px;">
                    <span style="color: var(--text-light);">Restaurant Subtotal:</span>
                    <strong style="font-size: 1.2rem; margin-left: 10px;">₹${vendor.subtotal.toFixed(2)}</strong>
                </div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = cartHTML;
    
    // RENDER ORDER SUMMARY
    let deliveryFee = 0;
    const routeCounts = {};
    vendorIds.forEach(id => {
        const rData = restaurants.find(r => r.id === id);
        const route = (rData && rData.route) ? rData.route : 'Route A';
        routeCounts[route] = (routeCounts[route] || 0) + 1;
    });
    
    Object.values(routeCounts).forEach(count => {
        if (count > 0) {
            deliveryFee += 40 + (count - 1) * 20;
        }
    });
    const taxes = grandTotal * 0.08; // 8% fake tax
    const total = grandTotal + deliveryFee + taxes;
    
    let summaryHTML = `
        <div style="margin-bottom: 15px; display: flex; justify-content: space-between;">
            <span>Item Total</span>
            <strong>₹${grandTotal.toFixed(2)}</strong>
        </div>
        <div style="margin-bottom: 15px; display: flex; justify-content: space-between; color: var(--text-light);">
            <span>Delivery Fee (${vendorIds.length} location${vendorIds.length > 1 ? 's' : ''})</span>
            <span>₹${deliveryFee.toFixed(2)}</span>
        </div>
        <div style="margin-bottom: 15px; display: flex; justify-content: space-between; color: var(--text-light);">
            <span>Taxes & Fees</span>
            <span>₹${taxes.toFixed(2)}</span>
        </div>
        <div style="border-top: 2px dashed var(--border-color); margin: 15px 0;"></div>
        <div style="margin-bottom: 20px; display: flex; justify-content: space-between; font-size: 1.2rem;">
            <strong>Grand Total</strong>
            <strong style="color: var(--primary-color);">₹${total.toFixed(2)}</strong>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 15px;">Proceed to Checkout</a>
    `;
    
    orderSummaryContainer.innerHTML = summaryHTML;
}

// Call render if on cart page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cartContainer')) {
        renderCart();
    }
});
