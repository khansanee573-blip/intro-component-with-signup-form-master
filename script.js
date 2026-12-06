
// =========================
// Select Elements
// =========================

const signupForm = document.getElementById("signupForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");


// =========================
// Show Error Function
// =========================

function showError(input, message) {

    const formGroup = input.parentElement;

    formGroup.classList.add("error");

    const errorMessage = formGroup.querySelector(".error-message");

    errorMessage.textContent = message;
}


// =========================
// Remove Error Function
// =========================

function removeError(input) {

    const formGroup = input.parentElement;

    formGroup.classList.remove("error");

    const errorMessage = formGroup.querySelector(".error-message");

    errorMessage.textContent = "";
}


// =========================
// Check Required Fields
// =========================

function checkRequired(input, fieldName) {

    if (input.value.trim() === "") {

        showError(input, fieldName + " cannot be empty");

        return false;
    }

    removeError(input);

    return true;
}


// =========================
// Check Email
// =========================

function checkEmail() {

    const emailValue = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {

        showError(email, "Email cannot be empty");

        return false;

    } else if (!emailPattern.test(emailValue)) {

        showError(email, "Looks like this is not an email");

        return false;
    }

    removeError(email);

    return true;
}


// =========================
// Form Submit
// =========================

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const firstNameValid = checkRequired(firstName, "First Name");

    const lastNameValid = checkRequired(lastName, "Last Name");

    const emailValid = checkEmail();

    const passwordValid = checkRequired(password, "Password");


    // Check All Fields

    if (
        firstNameValid &&
        lastNameValid &&
        emailValid &&
        passwordValid
    ) {

        alert("Your free trial signup form is valid!");

        signupForm.reset();

        // Remove all error messages
        [firstName, lastName, email, password].forEach(removeError);

    }

});


// =========================
// Remove Error While Typing
// =========================

[firstName, lastName, email, password].forEach(function (input) {

    input.addEventListener("input", function () {

        removeError(input);

    });

});
