var loginEmail = document.getElementById("loginEmail");
var loginPassword = document.getElementById("loginPassword");
var loginEmailError = document.getElementById("emailError");
var loginPasswordError = document.getElementById("passwordError");


// ============ Login Function  ============

function login(e) {
    e.preventDefault();

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var email = loginEmail.value.trim();
    var password = loginPassword.value;

    // check if fields are empty first 
    if (email == "") {
        loginEmailError.textContent = "must be not empty";
        loginEmailError.style.color = "red";
        loginPasswordError.textContent = "";
        return;
    }

    if (password == "") {
        loginPasswordError.textContent = "must be not empty";
        loginPasswordError.style.color = "red";
        loginEmailError.textContent = "";
        return;
    }

    // search for email first, then check password 
    var foundEmail = false;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            foundEmail = true;

            if (users[i].password === password) {
                // correct -> go to exam
                window.location.replace("exam.html");
                return;
            }

            // email found but password wrong -> stop loop
            break;
        }
    }

    // show  error message 
    if (!foundEmail) {
        loginEmailError.textContent = "Wrong email";
        loginEmailError.style.color = "red";
        loginPasswordError.textContent = "";
    } else {
        loginPasswordError.textContent = "Wrong password";
        loginPasswordError.style.color = "red";
        loginEmailError.textContent = "";
    }
}