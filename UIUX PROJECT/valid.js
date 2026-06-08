
var myName = document.getElementById("name");
var mySecondName = document.getElementById("secondName");
var myAge = document.getElementById("age");
var myEmail = document.getElementById("email");
var myPassword = document.getElementById("password");
var myConfirmPassword = document.getElementById("confirmPassword");

//  error message 
var nameError = document.getElementById("validateMessage");
var secondNameError = document.getElementById("secondNameMessage");
var ageError = document.getElementById("ageMessage");
var emailError = document.getElementById("emailMessage");
var passwordError = document.getElementById("passwordMessage");
var confirmPasswordError = document.getElementById("confirmPasswordMessage");




function inputValidation() {
    console.log(myName.value);
    if (myName.value.trim() == "") {
        nameError.textContent = "must be not empty";
    }
    else if (isFinite(myName.value) ) {
        nameError.textContent = "must be not number";
    }
    else if (myName.value.length < 3) {
        nameError.textContent = "must be at least 3 characters";
    }
    else {
        nameError.textContent = ""; 
    }
}

// Input validation for Second Name
function secondNameValidation() {
    if (mySecondName.value == "") {
        secondNameError.textContent = "must be not empty";
    }
    else if (isFinite(mySecondName.value)) {
        secondNameError.textContent = "must be not number";
    }else {
        secondNameError.textContent = ""; 
    }
   
}

// Input validation  Age
function ageValidation() {
    if (myAge.value == "") {
        ageError.textContent = "must be not empty";
    }
    else if (myAge.value < 18 || myAge.value > 80 ) {
        ageError.textContent = "age must be between 18 and 80";
    }else {
        ageError.textContent = ""; 
    }
    
}

// Input validation  Email
function emailValidation() {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (myEmail.value == "") {
        emailError.textContent = "must be not empty";
    }
    else if (!emailPattern.test(myEmail.value)) {
        emailError.textContent = "invalid email format";
    }else {
        emailError.textContent = ""; 
    }
    
}

// Password validation
function passwordValidation() {
    if (myPassword.value == "") {
        passwordError.textContent = "must be not empty";
    }
    else if (myPassword.value.length < 6) {
        passwordError.textContent = "must be at least 6 characters";
    }
    else if (myPassword.value.length > 20) {
        passwordError.textContent = "must be less than 20 characters";
    }
    else if (!/[A-Z]/.test(myPassword.value)) {
        passwordError.textContent = "must contain at least one uppercase letter";
    }
    else if (!/[a-z]/.test(myPassword.value)) {
        passwordError.textContent = "must contain at least one lowercase letter";
    }
    else if (!/[0-9]/.test(myPassword.value)) {
        passwordError.textContent = "must contain at least one number";
    }else {
        passwordError.textContent = ""; 
    }
    
}

// Confirm Password validation
function confirmPasswordValidation() {
    if (myConfirmPassword.value == "") {
        confirmPasswordError.textContent = "must be not empty";
    }
    else if (myConfirmPassword.value !== myPassword.value) {
        confirmPasswordError.textContent = "passwords do not match";
    }else {
        confirmPasswordError.textContent = ""; 
    }
    
}



// Form validation on submit
function FormValidation(e) {
    e.preventDefault();
    
    var isValid = true;

    // Validate Name
    if (myName.value.trim() == "") {
        nameError.textContent = "must be not empty";
        isValid = false;
    }
    else if (isFinite(myName.value) && myName.value.trim() !== "") {
        nameError.textContent = "must be not number";
        isValid = false;
    }
    else if (myName.value.trim().length < 3) {
        nameError.textContent = "must be at least 3 characters";
        isValid = false;
    }

    // Validate Second Name
    if (mySecondName.value.trim() == "") {
        secondNameError.textContent = "must be not empty";
        isValid = false;
    }
    else if (isFinite(mySecondName.value) && mySecondName.value.trim() !== "") {
        secondNameError.textContent = "must be not number";
        isValid = false;
    }

    // Validate Age
    if (myAge.value == "") {
        ageError.textContent = "must be not empty";
        isValid = false;
    }
    else if (myAge.value < 1 || myAge.value > 120) {
        ageError.textContent = "age must be between 1 and 120";
        isValid = false;
    }

    // Validate Email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (myEmail.value.trim() == "") {
        emailError.textContent = "must be not empty";
        isValid = false;
    }
    else if (!emailPattern.test(myEmail.value)) {
        emailError.textContent = "invalid email format";
        isValid = false;
    }

    // Validate Password
    if (myPassword.value == "") {
        passwordError.textContent = "must be not empty";
        isValid = false;
    }
    else if (myPassword.value.length < 6) {
        passwordError.textContent = "must be at least 6 characters";
        isValid = false;
    }

    // Validate Confirm Password
    if (myConfirmPassword.value == "") {
        confirmPasswordError.textContent = "must be not empty";
        isValid = false;
    }
    else if (myConfirmPassword.value !== myPassword.value) {
        confirmPasswordError.textContent = "passwords do not match";
        isValid = false;
    }

    // Validate Gender
    var gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
        alert("Please select your gender");
        
       
    }



    // If all valid, save to localStorage
    if (isValid) {
        var userData = {
            name: myName.value.trim(),
            secondName: mySecondName.value.trim(),
            age: myAge.value,
            email: myEmail.value.trim(),
            password: myPassword.value,
            gender: gender.value
        };
        


        var users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(userData);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("hasAccount", "true");

    window.location.replace("SignIn.html");
}
        
    }















