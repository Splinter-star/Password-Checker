let password = document.getElementById("password");

let result = document.getElementById("result");

let checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", function() {

    let userPassword = password.value;

    // Check password length
    if (userPassword.length < 8) {

        result.innerHTML = "Weak Password";

    } else {

        result.innerHTML = "Good Password";

    }

    // Check uppercase letters
    let hasUppercase = /[A-Z]/.test(userPassword);

    console.log(hasUppercase);
    let hasLowercase = /[a-z]/.test(userPassword);

    console.log(hasLowercase);
    let hasNumber = /[0-9]/.test(userPassword);

    console.log(hasNumber);
    let hasSpecial = /[^A-Za-z0-9]/.test(userPassword);

    console.log(hasSpecial);

});
