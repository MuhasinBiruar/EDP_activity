
const backBtn = document.getElementById('backBtn');

const emailInput = document.getElementById('email');
const emailError = document.getElementById('email_error');

const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('password_error');

const signIn = document.getElementById('signPage');

backBtn.addEventListener('click', () =>{
    location.href = "../index.html";
})

//handles email
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


emailInput.addEventListener('blur', () => {
    const email = emailInput.value.trim();
    if(email === "" || !isValidEmail(email)){
        emailError.classList.remove('hidden');
    } else {
        emailError.classList.add('hidden');
    }
})

//handles password
passwordInput.addEventListener('input', () => { 
    const password = passwordInput.value;
    if(password === "")
        passwordError.textContent = "input password";
    else
        passwordError.textContent = "";
})

passwordInput.addEventListener('blur', () => { 
    const password = passwordInput.value;
    if(password === "")
        passwordError.textContent = "input password";
    else
        passwordError.textContent = "";
})

signIn.addEventListener('submit', (e) => {
    e.preventDefault(); 

    if(emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim()) || passwordInput.value === ""){
        alert("Chotto Matte! Please fill in all required fields correctly senpai!");
        return;
    }
    else
        alert("Sign In Successful! Welcome back, senpai!");
});

window.addEventListener('load', () => {
            const signPage = document.getElementById('signPage');
            setTimeout(() => {
                signPage.classList.remove('translate-y-full', 'opacity-0');
                signPage.classList.add('translate-y-0', 'opacity-100');
            }, 100);
        });