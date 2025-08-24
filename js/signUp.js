let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirm_password");
let signUpBtn = document.getElementById("signUpBtn");
let required = document.getElementById("required");
let alreadythere = document.getElementById("alreadythere");
let Success = document.getElementById('Success');
let validPass = document.getElementById('validPass')
let emailval =  /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
let passval = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
let nameval = /^[a-zA-Z_.-]{3,16}$/
let Users = [];

signUpBtn.addEventListener('click', function(e){
    e.preventDefault(); 
    let emailExists = Users.some(user => user.email === email.value);
    if (emailExists) {
        alreadythere.classList.replace('d-none','d-flex');
        return; 
    } else {
        addNewUser();
    }
});

function addNewUser() {
    if (email.value === '' || username.value === '' || password.value === '' || confirmPassword.value === '') {
        validPass.classList.replace('d-flex', 'd-none');
        required.classList.replace('d-none', 'd-flex');
        return;
    }

    if (password.value !== confirmPassword.value) {
        validPass.textContent = "Passwords do not match!";
        validPass.classList.replace('d-none', 'd-flex');
        required.classList.replace('d-flex', 'd-none');
        return;
    }

    if (!emailval.test(email.value) || !passval.test(password.value) || !nameval.test(username.value)) {
        validPass.textContent = "Make sure email, username, and password are valid!";
        validPass.classList.replace('d-none', 'd-flex');
        required.classList.replace('d-flex', 'd-none');
        return;
    }

    let newUser = {
        username: username.value,
        email: email.value,
        password: password.value
    };

    Users.push(newUser);
    localStorage.setItem('data', JSON.stringify(Users));

    Success.classList.replace('d-none', 'd-flex');
    alreadythere.classList.replace('d-flex', 'd-none');
    required.classList.replace('d-flex', 'd-none');
    validPass.classList.replace('d-flex', 'd-none');

    clearItem();
    setTimeout(() => {
    window.location.href = "index.html"; 
});
}

function clearItem() {
    username.value = '';
    email.value = '';
    password.value = '';
    confirmPassword.value = '';
}
