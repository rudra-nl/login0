const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click',()=>{
    container.classList.add('active');

})

loginBtn.addEventListener('click',()=>{
    container.classList.remove('active');
})

// back

// --- BACKEND INTEGRATION ---

const BASE_URL = '/auth'; // Replace with your production URL later

// Handle Registration
const registerForm = document.querySelector('.form-box.register form');
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = registerForm.querySelectorAll('input')[0].value;
    const email = registerForm.querySelectorAll('input')[1].value;
    const password = registerForm.querySelectorAll('input')[2].value;

    try {
        const response = await fetch(`${BASE_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();
        if (response.ok) {
    alert('Registration successful!');
    
    // Simple way to handle the verification requirement
    const code = prompt("Please enter the verification code sent to your email:");
    
    if (code) {
        const verifyRes = await fetch(`${BASE_URL}/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, verificationCode: code })
        });
        
        if (verifyRes.ok) {
            alert('Email verified successfully! You can now login.');
            container.classList.remove('active'); // Switch to login side
        } else {
            alert('Verification failed. Please try again.');
        }
    }
    }else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Signup error:', error);
    }
});

// Handle Login
const loginForm = document.querySelector('.form-box.login form');
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Note: Your backend login requires email, so make sure your 
    // login input placeholder/type is updated to Email.
    const email = loginForm.querySelectorAll('input')[0].value;
    const password = loginForm.querySelectorAll('input')[1].value;

    try {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (response.ok) {
            alert('Login Successful!');
            localStorage.setItem('token', data.token); // Store JWT if provided
            window.location.href = '/dashboard.html'; // Redirect
        } else {
            alert('Login failed: ' + data.message);
        }
    } catch (error) {
        console.error('Login error:', error);
    }
});

