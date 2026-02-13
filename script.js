let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("#loginForm");

form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    let emailError = document.querySelector("#emailError");
    let passwordError = document.querySelector("#passwordError");
    let successMessage = document.querySelector("#successMessage");

    // Reset everything first
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let emailans = emailRegex.test(email.value.trim());
    let passwordans = passwordRegex.test(password.value.trim());

    let isValid = true;

    if (!emailans) {
        emailError.textContent = "Email is incorrect";
        isValid = false;
    }

    if (!passwordans) {
        passwordError.textContent = "Password is incorrect";
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Everything is correct ✅";
    }
});

