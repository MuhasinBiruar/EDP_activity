
const backBtn = document.getElementById('backBtn');

const emailInput = document.getElementById('email');
const emailError = document.getElementById('email_error');

const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('password_error');

const phoneNumInput = document.getElementById('number');
const phoneNumError = document.getElementById('number_error');
const signUp = document.getElementById('signPage');

backBtn.addEventListener('click', () =>{
    location.href = "../index.html";
})

//handles phone number
phoneNumInput.addEventListener('input', () => { 
    const phoneNum = phoneNumInput.value.trim();
    if(/[A-Z]/.test(phoneNum) || /[a-z]/.test(phoneNum))
        phoneNumError.textContent = "only numbers are allowed.";
    else if(phoneNum.length !== 11)
        phoneNumError.textContent = "must be 11 digits long.";
    else
        phoneNumError.textContent = "";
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
    if(password.length < 8)
        passwordError.textContent = "must be at least 8 characters long.";
    else if(!/[A-Z]/.test(password))
        passwordError.textContent = "must contain at least one uppercase letter.";
    else if(!/[0-9]/.test(password))
        passwordError.textContent = "must contain at least one number.";
    else
        passwordError.textContent = "";
})

passwordInput.addEventListener('blur', () => { 
    const password = passwordInput.value;
    if(password.length < 8)
        passwordError.textContent = "must be at least 8 characters long.";
    else if(!/[A-Z]/.test(password))
        passwordError.textContent = "must contain at least one uppercase letter.";
    else if(!/[0-9]/.test(password))
        passwordError.textContent = "must contain at least one number.";
    else
        passwordError.textContent = "";
})

signUp.addEventListener('submit', (e) => {
    e.preventDefault(); 

    if(emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim()) || passwordInput.value === "" || 
       phoneNumInput.value.trim().length !== 11 || /[A-Z]/.test(phoneNumInput.value.trim()) || /[a-z]/.test(phoneNumInput.value.trim())){
        alert("Chotto Matte! Please fill in all required fields correctly senpai!");
        return;
    }
    else
        alert("Sign In Successful! Congratulations, senpai!");
});

window.addEventListener('load', () => {
            const signPage = document.getElementById('signPage');
            setTimeout(() => {
                signPage.classList.remove('translate-y-full', 'opacity-0');
                signPage.classList.add('translate-y-0', 'opacity-100');
            }, 100);
        });