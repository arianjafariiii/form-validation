const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const submitError = document.getElementById("submit-error");


const nameValidate = () => {
    const name = document.getElementById("contact-name").value;
    if(name.length ===0){
        nameError.innerHTML = `Name is reauired`
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*/)){
        nameError.innerHTML = `Write full name`        
        return false;
    }
    nameError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`
    return true;
}

const phoneValidate = () => {
    var phoneContact = document.getElementById("contact-phone").value;
    if(phoneContact.length === 0 ) {
        phoneError.innerHTML = `Phone No. is required`;
        return false;
    }
    if(phoneContact.length !== 10) {
        phoneError.innerHTML = `Phone No. should have 10 numbers!`;
        return false;
    }
    if(!phoneContact.match(/^[0-9]{10}$/)){
        phoneError.innerHTML = `Phone No. should have numbers!`;
        return false;
    }
    phoneError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    return true;


}

const emailValidate = () => {
    var email = document.getElementById("contact-email").value;
    if(email.length === 0) {
        emailError.innerHTML = `Email reauired`;
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = `Email invalid!`;
        return false;
    }
    emailError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    return true;
}


const validateMessage = () => {
    var message = document.getElementById("contact-message").value;
    var required = 30;
    var left = required - message.length;
    if(left > 0) {
        messageError.innerHTML = `${left} more characters required`;
        return false;
    }
    messageError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}


const formValidate = () => {
    if(!validateMessage() || !nameValidate() || !emailValidate() || !phoneValidate()) {
        submitError.style.display = 'block';
        submitError.innerHTML = `Please fix error to submit`;
        setTimeout(() => {submitError.style.display = "none"}, 3000);
        return false;
    }
}