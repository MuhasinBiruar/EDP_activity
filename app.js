const signUpBtn = document.getElementById('signUpBtn');
const signInBtn = document.getElementById('signInBtn');

window.addEventListener('load', () => {
            const signPage = document.getElementById('signPage');
            setTimeout(() => {
                signPage.classList.remove('translate-y-full', 'opacity-0');
                signPage.classList.add('translate-y-0', 'opacity-100');
            }, 100);
        });


signInBtn.addEventListener('click', () =>{
    location.href = "Sign_In/index.html";
})

signUpBtn.addEventListener('click', () =>{
    location.href = "Sign_up/index.html";
})