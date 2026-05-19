// Global App Logic for Zomato

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initDarkMode();
    updateCartBadge();
});

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Dark mode toggle functionality
function initDarkMode() {
    const toggleBtn = document.getElementById('darkModeToggle');
    if (!toggleBtn) return;
    
    // Check localStorage
    const isDark = localStorage.getItem('zomato_darkmode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('dark-mode');
        const isNowDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('zomato_darkmode', isNowDark);
        
        toggleBtn.innerHTML = isNowDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
}

// Toast Notification System
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let icon = '';
    if (type === 'success') icon = '<i class="fa-solid fa-circle-check" style="color: var(--success-color)"></i>';
    else if (type === 'error') icon = '<i class="fa-solid fa-circle-exclamation" style="color: var(--danger-color)"></i>';
    else if (type === 'info') icon = '<i class="fa-solid fa-circle-info" style="color: var(--primary-color)"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Modal Toggle Logic
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Update global cart badge
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    
    const cart = JSON.parse(localStorage.getItem('zomato_cart')) || [];
    let totalItems = 0;
    cart.forEach(item => totalItems += item.quantity);
    
    if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'flex';
        // re-trigger animation
        badge.style.animation = 'none';
        badge.offsetHeight; 
        badge.style.animation = 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    } else {
        badge.style.display = 'none';
    }
}

// Ensure the helper functions are available globally
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.updateCartBadge = updateCartBadge;
