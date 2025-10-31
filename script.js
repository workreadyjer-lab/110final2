// StreamVibe Authentication System

// Utility Functions
function getUsers() {
    const users = localStorage.getItem('streamvibe_users');
    return users ? JSON.parse(users) : [];
}

function saveUser(userData) {
    const users = getUsers();
    users.push(userData);
    localStorage.setItem('streamvibe_users', JSON.stringify(users));
}

function findUser(username) {
    const users = getUsers();
    return users.find(user => user.username.toLowerCase() === username.toLowerCase());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateUsername(username) {
    // Username: 3-20 characters, letters, numbers, underscore only
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

function validatePassword(password) {
    // Password: at least 6 characters
    return password.length >= 6;
}

// Password Toggle Function
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password');
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// For login page (single password field)
function togglePassword() {
    togglePassword('password');
}

// Loading Functions
function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// Success Modal Functions
function showSuccessModal() {
    document.getElementById('successModal').style.display = 'flex';
}

function goToLogin() {
    window.location.href = 'login.html';
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', function() {
    console.log('StreamVibe Auth System loaded');
    
    // Check if we're on login page
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        initializeLoginPage();
    }
    
    // Check if we're on signup page
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        initializeSignupPage();
    }
});

function initializeLoginPage() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Validation
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }
        
        showLoading();
        
        // Simulate network delay
        setTimeout(() => {
            const user = findUser(username);
            
            if (!user) {
                hideLoading();
                alert('❌ Username not found. Please check your username or create a new account.');
                return;
            }
            
            if (user.password !== password) {
                hideLoading();
                alert('❌ Incorrect password. Please try again.');
                return;
            }
            
            // Successful login
            if (remember) {
                localStorage.setItem('streamvibe_current_user', JSON.stringify(user));
            }
            
            hideLoading();
            
            // Show success and redirect to a dashboard (or show success message)
            alert(`🎉 Welcome back, ${user.firstName}! 
            
✅ Login successful!
👤 Username: ${user.username}
📧 Email: ${user.email}
📺 Plan: ${user.plan.toUpperCase()}

You are now logged in to StreamVibe!`);
            
            console.log('User logged in:', user);
            
            // In a real app, you'd redirect to dashboard
            // window.location.href = 'dashboard.html';
            
        }, 1500);
    });
}

function initializeSignupPage() {
    const signupForm = document.getElementById('signupForm');
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const selectedPlan = document.querySelector('input[name="plan"]:checked')?.value || 'basic';
        const terms = document.getElementById('terms').checked;
        const newsletter = document.getElementById('newsletter').checked;
        
        // Validation
        if (!firstName || !lastName || !email || !username || !password) {
            alert('❌ Please fill in all required fields');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('❌ Please enter a valid email address');
            return;
        }
        
        if (!validateUsername(username)) {
            alert('❌ Username must be 3-20 characters long and contain only letters, numbers, and underscores');
            return;
        }
        
        if (!validatePassword(password)) {
            alert('❌ Password must be at least 6 characters long');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('❌ Passwords do not match');
            return;
        }
        
        if (!terms) {
            alert('❌ Please agree to the Terms of Service');
            return;
        }
        
        // Check if username or email already exists
        const existingUser = findUser(username);
        const users = getUsers();
        const emailExists = users.find(user => user.email.toLowerCase() === email.toLowerCase());
        
        if (existingUser) {
            alert('❌ Username already exists. Please choose a different username.');
            return;
        }
        
        if (emailExists) {
            alert('❌ Email already registered. Please use a different email or try logging in.');
            return;
        }
        
        showLoading();
        
        // Create new user account
        setTimeout(() => {
            const newUser = {
                id: Date.now(),
                firstName: firstName,
                lastName: lastName,
                email: email,
                username: username,
                password: password, // In production, this would be hashed
                plan: selectedPlan,
                newsletter: newsletter,
                createdAt: new Date().toISOString()
            };
            
            saveUser(newUser);
            
            hideLoading();
            showSuccessModal();
            
            console.log('New user created:', newUser);
            
        }, 2500);
    });
}

// Debug functions (for testing in console)
function viewAllUsers() {
    const users = getUsers();
    console.log('All registered users:', users);
    console.table(users);
    return users;
}

function clearAllUsers() {
    localStorage.removeItem('streamvibe_users');
    localStorage.removeItem('streamvibe_current_user');
    console.log('All users cleared');
}

// Make debug functions globally available
window.viewAllUsers = viewAllUsers;
window.clearAllUsers = clearAllUsers;