// Checkout and Tracking System

document.addEventListener('DOMContentLoaded', () => {
    initCheckout();
});

function initCheckout() {
    const checkoutForm = document.getElementById('checkoutForm');
    if (!checkoutForm) return;

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button and show loading state
        const submitBtn = checkoutForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        
        // Simulate fake payment delay (2 seconds)
        setTimeout(() => {
            // "Success"
            document.getElementById('checkoutContainer').style.display = 'none';
            document.getElementById('successContainer').style.display = 'block';
            
            // Trigger Confetti
            fireConfetti();
            
            // Generate Logistics Information
            generateLogisticsInfo();

            // Save Order to History before clearing
            let orderHistory = JSON.parse(localStorage.getItem('zomato_orders')) || [];
            const currentCart = JSON.parse(localStorage.getItem('zomato_cart')) || [];
            if(currentCart.length > 0) {
                // Calculate total to store alongside order
                let totalAmount = 0;
                let restaurantsSet = new Set();
                currentCart.forEach(item => {
                    totalAmount += item.price * item.quantity;
                    restaurantsSet.add(item.restaurantId);
                });
                let dFee = 0;
                const rCounts = {};
                Array.from(restaurantsSet).forEach(id => {
                    const rData = restaurants.find(r => r.id === id);
                    const route = (rData && rData.route) ? rData.route : 'Route A';
                    rCounts[route] = (rCounts[route] || 0) + 1;
                });
                Object.values(rCounts).forEach(count => {
                    if (count > 0) dFee += 40 + (count - 1) * 20;
                });
                const taxes = totalAmount * 0.08;
                totalAmount = totalAmount + dFee + taxes;

                orderHistory.unshift({
                    orderId: 'ORD-' + Math.floor(Math.random() * 1000000),
                    date: new Date().toLocaleString(),
                    items: currentCart,
                    total: totalAmount.toFixed(2)
                });
                localStorage.setItem('zomato_orders', JSON.stringify(orderHistory));
            }

            // Clear Cart
            localStorage.removeItem('zomato_cart');
            if (window.updateCartBadge) window.updateCartBadge();
            
            // Start order tracking simulation
            startTrackingSimulation();
            
        }, 2000);
    });
}

function fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        // Simple DOM based confetti if canvas isn't available, but we'll simulate using a bunch of styled divs
        createConfettiParticle();
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function createConfettiParticle() {
    const colors = ['#E23744', '#20bf6b', '#f7b731', '#0984e3', '#e84393'];
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '10px';
    particle.style.height = '10px';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = '-10px';
    particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    particle.style.zIndex = '9999';
    particle.style.pointerEvents = 'none';
    document.body.appendChild(particle);

    const animationDuration = Math.random() * 2 + 2;
    particle.style.transition = `top ${animationDuration}s linear, transform ${animationDuration}s ease-in-out`;
    
    setTimeout(() => {
        particle.style.top = '100vh';
        particle.style.transform = `rotate(${Math.random() * 360}deg)`;
    }, 50);

    setTimeout(() => {
        particle.remove();
    }, animationDuration * 1000);
}

function startTrackingSimulation() {
    // We will animate the steps in the tracking timeline
    const steps = document.querySelectorAll('.tracking-step');
    let currentStep = 0;
    
    // Step 0 is active by default (Order Received)
    steps[0].classList.add('active');
    
    const interval = setInterval(() => {
        currentStep++;
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            
            // Update progress bar
            const lines = document.querySelectorAll('.tracking-line-inner');
            if (currentStep - 1 < lines.length) {
                lines[currentStep - 1].style.height = '100%';
            }
            
            // Change message
            if (currentStep === 1) {
                document.getElementById('statusMessage').innerText = "Restaurants are preparing your food...";
            } else if (currentStep === 2) {
                document.getElementById('statusMessage').innerText = "Delivery partners have picked up your orders!";
            } else if (currentStep === 3) {
                document.getElementById('statusMessage').innerText = "Delivered! Enjoy your meal!";
                clearInterval(interval);
                
                // Hide ETA logic, show Review UI
                const partnerModal = document.getElementById('partnerInfoModal');
                const partnerBtn = document.getElementById('deliveryPartnerBtn');
                if (partnerModal) partnerModal.style.display = 'none';
                if (partnerBtn) partnerBtn.style.display = 'none';
                
                setTimeout(() => {
                    const reviewModal = document.getElementById('reviewModal');
                    if(reviewModal) {
                        reviewModal.style.display = 'block';
                        reviewModal.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 1500);
            }
            
        } else {
            clearInterval(interval);
        }
    }, 4000); // 4 seconds per step for simulation
}

function generateLogisticsInfo() {
    if (typeof getGroupedCart !== 'function' || typeof restaurants === 'undefined') return;
    
    const grouped = getGroupedCart();
    const rIds = Object.keys(grouped);
    
    if(rIds.length === 0) return;
    
    const routesInOrder = new Set();
    const orderedRestaurants = [];
    
    rIds.forEach(id => {
        const rData = restaurants.find(r => r.id === id);
        if(rData) {
            routesInOrder.add(rData.route || 'Route A');
            orderedRestaurants.push(rData.name + " (" + (rData.route || 'Route A') + ")");
        }
    });

    const contentDiv = document.getElementById('partnerInfoContent');
    const displayBtn = document.getElementById('deliveryPartnerBtn');
    
    if(contentDiv && displayBtn) {
        displayBtn.style.display = 'inline-block';
        
        const routeArr = Array.from(routesInOrder);
        let html = '';
        
        const driverNames = ['Ramesh Kumar', 'Suresh Singh', 'Subhajit Ghosh', 'Manoj Sharma', 'Vikram Yadav'];
        const getRandomDriver = () => {
            const name = driverNames[Math.floor(Math.random() * driverNames.length)];
            const phone = '+91 ' + Math.floor(6000000000 + Math.random() * 3999999999);
            const eta = Math.floor(25 + Math.random() * 20); // 25-45 mins
            return {name, phone, eta};
        };

        if(routeArr.length === 1) {
            const d1 = getRandomDriver();
            html += `<p style="margin-bottom: 10px;"><strong>Delivery Partner:</strong> <span style="color: var(--primary-color);">1 Partner Assigned</span></p>`;
            html += `<p style="color: var(--text-light); font-size: 0.9rem; line-height: 1.4;">Since all your ordered items are from <strong>${routeArr[0]}</strong>, a single delivery partner will consolidate your order.</p>`;
            html += `<div style="background: rgba(32, 191, 107, 0.1); border: 1px solid var(--success-color); padding: 15px; border-radius: var(--radius-sm); margin: 15px 0;">
                <p style="margin: 0 0 5px 0;"><strong>Name:</strong> ${d1.name}</p>
                <p style="margin: 0 0 5px 0;"><strong>Contact:</strong> ${d1.phone}</p>
                <p style="margin: 0; color: var(--success-color);"><strong>ETA:</strong> arriving in ${d1.eta} minutes</p>
            </div>`;
        } else {
            const d1 = getRandomDriver();
            const d2 = getRandomDriver();
            html += `<p style="margin-bottom: 10px;"><strong>Delivery Partners:</strong> <span style="color: var(--primary-color);">2 Partners Assigned</span></p>`;
            html += `<p style="color: var(--text-light); font-size: 0.9rem; line-height: 1.4;">You have ordered from both Routes. Due to distance, two separate partners have been assigned.</p>`;
            html += `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0;">
                <div style="background: rgba(32, 191, 107, 0.1); border: 1px solid var(--success-color); padding: 10px; border-radius: var(--radius-sm);">
                    <p style="margin: 0 0 5px 0; font-size: 0.9rem; font-weight: bold;">Route A Partner</p>
                    <p style="margin: 0 0 3px 0; font-size: 0.85rem;">Name: ${d1.name}</p>
                    <p style="margin: 0 0 3px 0; font-size: 0.85rem;">Phone: ${d1.phone}</p>
                    <p style="margin: 0; font-size: 0.85rem; color: var(--success-color);">ETA: ${d1.eta} min</p>
                </div>
                <div style="background: rgba(32, 191, 107, 0.1); border: 1px solid var(--success-color); padding: 10px; border-radius: var(--radius-sm);">
                    <p style="margin: 0 0 5px 0; font-size: 0.9rem; font-weight: bold;">Route B Partner</p>
                    <p style="margin: 0 0 3px 0; font-size: 0.85rem;">Name: ${d2.name}</p>
                    <p style="margin: 0 0 3px 0; font-size: 0.85rem;">Phone: ${d2.phone}</p>
                    <p style="margin: 0; font-size: 0.85rem; color: var(--success-color);">ETA: ${d2.eta} min</p>
                </div>
            </div>`;
        }
        
        html += `<div style="margin-top: 15px; background: rgba(0,0,0,0.2); padding: 10px; border-radius: var(--radius-sm);">
            <p style="margin: 0; font-size: 0.85rem; line-height: 1.5;"><strong>Your Selected Restaurants:</strong><br>${orderedRestaurants.join('<br>')}</p>
        </div>`;
        
        contentDiv.innerHTML = html;
        document.getElementById('partnerInfoModal').style.display = 'none';
    }
}

function showDeliveryPartnerInfo() {
    const modal = document.getElementById('partnerInfoModal');
    if(modal) {
        if(modal.style.display === 'none' || modal.style.display === '') {
            modal.style.display = 'block';
            modal.scrollIntoView({ behavior: 'smooth' });
        } else {
            modal.style.display = 'none';
        }
    }
}

// Review System
let currentRating = 0;

window.setRating = function(rating) {
    currentRating = rating;
    const stars = document.querySelectorAll('#starContainer i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.style.color = 'var(--warning-color)';
        } else {
            star.style.color = '#ddd';
        }
    });
    
    const btn = document.getElementById('submitReviewBtn');
    if (btn) {
        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
    }
};

window.submitReview = function() {
    if (currentRating === 0) return;
    
    document.getElementById('starContainer').style.display = 'none';
    const btn = document.getElementById('submitReviewBtn');
    if(btn) btn.style.display = 'none';
    document.getElementById('reviewThankYou').style.display = 'block';
};
