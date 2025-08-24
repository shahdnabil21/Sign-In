let uname = document.getElementById('name');
let logout = document.getElementById('Logout');
let username = localStorage.getItem('username');

uname.innerHTML = 'Welcome '   + username

logout.addEventListener('click',function(){
    window.location.href = 'index.html'
})


