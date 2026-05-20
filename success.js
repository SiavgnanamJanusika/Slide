const form = document.getElementById('familyForm')
const fathername = document.getElementById('fathername')
const fatherwork = document.getElementById('fatherwork')
const fatherphonenumber = document.getElementById('fatherphonenumber')
const mothername = document.getElementById('mothername')
const motherwork = document.getElementById('motherwork')
const motherphonenumber = document.getElementById('motherphonenumber')






familyForm.addEventListener('familyForm',(e)=>{
   if(!validateInputs()){
    e.preventDefault();
   }
})

function validateInputs(){
    const fathernameVal = fathername.value.trim ()
    const fatherworkVal = fatherwork.value.trim ()
    const fatherphonenumberVal = fatherphonenumber.value.trim ()
    const mothernameVal = mothername.value.trim ()
    const motherworkVal = motherwork.value.trim ()
    const motherphonenumberVal = motherphonenumber.value.trim ()
   
    let success=true

    if(fathernameVal ===''){
        success=false;
        setError(fathername,"required")
    }
    else{
        setSuccess(fathername)
    }
    if(fatherworkVal===''){
        success=false;
        setError(fatherwork,"required")
    }
    else{
        setSuccess(fatherwork)
    }
    if (fatherphonenumberVal === ''){
        success=false;
        setError(fatherphonenumber,'required')
    }
    else{
        setSuccess(fatherphonenumber)
    }
    if(mothernameVal === ''){
        success=false;
        setError(mothername,' required')
    }
  
    else{
        setSuccess(mothername)
    }
    if (motherworkVal === '') {
        success = false;
        setError(motherwork, 'required')
    }
    else  {
        success = false;
        setError(motherwork)
    }
   
    if (motherphonenumberVal === '') {
        success = false;
        setError(motherphonenumber, 'required')
    }
    else  {
        success = false;
        setError(motherphonenumber)
    }
  



    return success;


}

function setError(element,message){
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = message;
    inputGroup.classList.add('error');
    inputGroup.classList.remove('success')
    
}
function setSuccess(element,message){
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = '';
    inputGroup.classList.add('success');
    inputGroup.classList.remove('error')
    
}

let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("form");{
    e.preventDefault(); 

    let user = {
        fname: document.getElementById("fname").value,
        lname: document.getElementById("lname").value,
        phone: document.getElementById("phonenumber").value,
        email: document.getElementById("email").value,
        nic: document.getElementById("nic").value,
        password: document.getElementById("password").value,
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    console.log(users);


};

form.addEventListener("form", function (e) {
    e.preventDefault();

    if (!validateInputs()) {
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = {
       
    
        fathername : fathername.value,
        fatherwork : fatherwork.value,
        fatherphonenumber : fatherphonenumber.value,
        mothername : mothername.value,
        motherwork : motherwork.value,
        motherphonenumber : motherphonenumber.value,

    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

 

  window.location.href = "Success.html"
});





