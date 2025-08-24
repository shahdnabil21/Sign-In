let email = document.getElementById("email");
let password = document.getElementById("password");
let error = document.getElementById("error");
let signUpBtn = document.getElementById("signUpBtn");
let Users = [];
Users = JSON.parse(localStorage.getItem('data'));
console.log(Users);
signUpBtn.addEventListener('click',function(e){
    e.preventDefault();
    logIn()
})


function logIn(){
    let validUser = false; 
    for (let i = 0; i < Users.length; i++) {
        if (email.value == Users[i].email && password.value == Users[i].password) {
            localStorage.setItem('username', Users[i].username);  
            validUser = true; 
            window.location.href = 'loggedin.html'
            break;  
        }
    }

    if (!validUser) {
        error.classList.replace('d-none', 'd-flex');
        console.log('error'); 
    }
}

