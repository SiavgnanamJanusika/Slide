const form = document.getElementById("form");
const email = document.getElementById("email");
const pwd = document.getElementById("pwd");

form.addEventListener("submit", function(e){

    e.preventDefault();

    if(!validateInputs()){
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = {
        email: email.value,
        password: pwd.value,
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Login Successful!");

});


function validateInputs(){

    const emailVal = email.value.trim();
    const pwdVal = pwd.value.trim();

    let success = true;

    
    if(emailVal === ''){
        success = false;
        setError(email,'email is required');
    }

    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)){
        success = false;
        setError(email,'enter valid email');
    }

    else{
        setSuccess(email);
    }


    
    if(pwdVal === ''){
        success = false;
        setError(pwd,'password is required');
    }

    else if(pwdVal.length < 8){
        success = false;
        setError(pwd,'password must be atleast 8 characters');
    }

    else{
        setSuccess(pwd);
    }

    return success;
}



function setError(element,message){

    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = message;

    inputGroup.classList.add('error');
    inputGroup.classList.remove('success');
}



function setSuccess(element){

    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = '';

    inputGroup.classList.add('success');
    inputGroup.classList.remove('error');
}