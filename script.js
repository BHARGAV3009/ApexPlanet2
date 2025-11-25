let userName = document.getElementById('name');
let email = document.getElementById('email');
let message = document.getElementById('message');
let alertTag = document.getElementById('alert-tag');
let submitBtn = document.getElementById('submit');
let closeBtn = document.querySelector('.close-btn');
let msgSpan = document.querySelector('.msg');
const defaultMsg = msgSpan.innerText;

submitBtn.addEventListener('click', (e) => {

    e.preventDefault();
    
    if( userName.value == "" || email.value == "" || message.value == "") {

        msgSpan.innerText = defaultMsg;

        alertTag.classList.remove('hide');
        alertTag.classList.add('show');
        
        setTimeout(() => {
            alertTag.classList.remove('show');
            alertTag.classList.add('hide');            
        }, 4000);

    } else {

        let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

        if(!emailPattern.test(email.value)) {

            msgSpan.innerText = 'Please Enter a valid email address!';
            alertTag.classList.remove('hide');
            alertTag.classList.add('show');

            setTimeout(() => {
            alertTag.classList.remove('show');
            alertTag.classList.add('hide');            
        }, 4000);
            return;

        } else {

            alertTag.classList.remove('show');
            alertTag.classList.add('hide');
            localStorage.setItem("name", userName.value);
            window.location = "todo.html";

        }

    }

});

closeBtn.addEventListener('click', () => {
        alertTag.classList.remove('show');
        alertTag.classList.add('hide');
}); 
