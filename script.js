document.addEventListener('DOMContentLoaded', () => {
    // Containers
    const authContainer = document.getElementById('auth-container');
    const loginSection = document.getElementById('login-section');
    const signupSection = document.getElementById('signup-section');
    const dashboardContainer = document.getElementById('dashboard-container');

    // Forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    // Buttons/Links
    const logoutBtn = document.getElementById('logout-btn');
    const showSignupLink = document.getElementById('show-signup');
    const showLoginLink = document.getElementById('show-login');

    // Display elements
    const displayUsername = document.getElementById('display-username');
    const loginError = document.getElementById('login-error');
    const signupError = document.getElementById('signup-error');

    // Utility: Get users from localStorage
    const getUsers = () => JSON.parse(localStorage.getItem('users')) || [];

    // Utility: Save users to localStorage
    const saveUser = (user) => {
        const users = getUsers();
        if (users.find(u => u.username === user.username)) return false;
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    };

    // View Management
    const showDashboard = (username) => {
        authContainer.classList.add('hidden');
        dashboardContainer.classList.remove('hidden');
        displayUsername.textContent = username;
    };

    const showAuth = () => {
        dashboardContainer.classList.add('hidden');
        authContainer.classList.remove('hidden');
        loginForm.reset();
        signupForm.reset();
        loginError.textContent = '';
        signupError.textContent = '';
    };

    const toggleToSignup = (e) => {
        e.preventDefault();
        loginSection.classList.add('hidden');
        signupSection.classList.remove('hidden');
    };

    const toggleToLogin = (e) => {
        e.preventDefault();
        signupSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    };

    // Session Management
    const checkSession = () => {
        const user = JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(sessionStorage.getItem('currentUser'));
        if (user) {
            showDashboard(user.username);
        } else {
            showAuth();
        }
    };

    // Handlers
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const rememberMe = document.getElementById('remember-me').checked;

        const users = getUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            const sessionUser = { username: user.username };
            if (rememberMe) {
                localStorage.setItem('currentUser', JSON.stringify(sessionUser));
            } else {
                sessionStorage.setItem('currentUser', JSON.stringify(sessionUser));
            }
            showDashboard(username);
        } else {
            loginError.textContent = 'Invalid username or password.';
        }
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        if (username.length < 3) {
            signupError.textContent = 'Username must be at least 3 characters.';
            return;
        }

        const newUser = { username, email, password };
        if (saveUser(newUser)) {
            // Auto login after signup
            sessionStorage.setItem('currentUser', JSON.stringify({ username }));
            showDashboard(username);
        } else {
            signupError.textContent = 'Username already exists.';
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        sessionStorage.removeItem('currentUser');
        showAuth();
        toggleToLogin({ preventDefault: () => {} });
    });

    showSignupLink.addEventListener('click', toggleToSignup);
    showLoginLink.addEventListener('click', toggleToLogin);

    // Initial check
    checkSession();
});
