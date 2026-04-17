const form = document.querySelector("form");
const emailInput = document.querySelector("input");
const submit = document.querySelector(".submit")
const errorMessage = document.querySelector(".errorMessage")
const label = document.querySelector("label img")

submit.addEventListener("click", validate)

function validate(e) {
    e.preventDefault();

    const emailValue = emailInput.value.trim();

     if (emailValue === "") {
        errorMessage.style.display = "block"
        label.style.display = "block"
     } else if  (!isEmail(emailValue)) {
        errorMessage.style.display = "block"
        label.style.display = "block"
     } else {
        errorMessage.style.display = "none"
     }
}

function isEmail(emailValue) {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    return emailPattern.test(emailValue)
}
