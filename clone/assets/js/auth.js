// Simulated Authentication for Zomato

document.addEventListener('DOMContentLoaded', () => {
    initAuthUI();
    checkAuthStatus();
});

function initAuthUI() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    const showSignupBtn = document.getElementById('showSignupBtn');
    const showLoginBtn = document.getElementById('showLoginBtn');

    const authWrapper = document.getElementById('authWrapper');

    if (showSignupBtn) {
        showSignupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
        });
    }

    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            signupForm.style.display = 'none';
            loginForm.style.display = 'block';
        });
    }

    // Login Submit
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('input[type="email"]').value;
            const password = loginForm.querySelector('input[type="password"]').value;

            if (email && password.length >= 6) {
                // Simulate login
                const user = { name: email.split('@')[0], email: email };
                localStorage.setItem('zomato_user', JSON.stringify(user));

                showToast('Welcome back, ' + user.name + '!', 'success');
                closeModal('authModal');
                checkAuthStatus();
                loginForm.reset();
            } else {
                showToast('Please enter valid credentials', 'error');
            }
        });
    }

    // Signup Submit
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = signupForm.querySelector('input[type="text"]').value;
            const email = signupForm.querySelector('input[type="email"]').value;
            const password = signupForm.querySelector('input[type="password"]').value;

            if (name && email && password.length >= 6) {
                // Simulate signup
                const user = { name: name, email: email };
                localStorage.setItem('zomato_user', JSON.stringify(user));

                showToast('Account created successfully!', 'success');
                closeModal('authModal');
                checkAuthStatus();
                signupForm.reset();
            } else {
                showToast('Please fill all fields correctly', 'error');
            }
        });
    }

    // Logout handling
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('zomato_user');
            showToast('Logged out successfully', 'info');
            checkAuthStatus();

            // If on checkout page, redirect to home
            if (window.location.pathname.includes('checkout.html')) {
                window.location.href = '../index.html';
            }
        });
    }
}

function checkAuthStatus() {
    const userContainer = document.getElementById('userNavContainer');
    if (!userContainer) return;

    const user = JSON.parse(localStorage.getItem('zomato_user'));

    if (user) {
        userContainer.innerHTML = `
            <span style="font-weight: 500; font-size:0.9rem;">Hi, ${user.name}</span>
            <a href="#" id="logoutBtn" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.8rem; margin-left: 10px;">Logout</a>
        `;
        // Re-attach logout event listener
        initAuthUI();
    } else {
        userContainer.innerHTML = `
            <a href="#" onclick="openModal('authModal')" class="btn btn-primary" style="padding: 8px 16px;">Log in</a>
        `;
    }
}
