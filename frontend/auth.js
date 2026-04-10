const authForm = document.getElementById('auth-form');
const toggleLink = document.getElementById('toggle-link');
const usernameInput = document.getElementById('username');
const authTitle = document.getElementById('auth-title');
const authBtn = document.getElementById('auth-btn');

let isLogin = true;

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    authTitle.innerText = isLogin ? "Welcome Back" : "Create Account";
    authBtn.innerText = isLogin ? "Login" : "Register";
    usernameInput.style.display = isLogin ? "none" : "block";
    usernameInput.required = !isLogin;
    toggleLink.innerText = isLogin ? "Register" : "Login";
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const username = usernameInput.value;

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const body = isLogin ? { email, password } : { username, email, password };

    try {
        const res = await fetch(`http://localhost:5000${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();
        if (res.ok) {
            if (isLogin) {
                localStorage.setItem('token', data.token);
                window.location.href = 'index.html';
            } else {
                alert("Success! Now Login.");
                location.reload();
            }
        } else { alert(data.msg); }
    } catch (err) { alert("Server Down"); }
});
