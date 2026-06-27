const loginMenuToggle = document.getElementById("menu-toggle");
const loginSiteMenu = document.getElementById("site-menu");
const loginClock = document.getElementById("login-clock");
const loginTip = document.getElementById("login-tip");
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const rememberMe = document.getElementById("remember-me");
const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const loginFeedback = document.getElementById("login-feedback");


let tipIndex = 0;

function setupNavigation() {
    if (!loginMenuToggle || !loginSiteMenu) {
        return;
    }
    loginMenuToggle.addEventListener("click", function () {
        const isOpen = loginSiteMenu.classList.toggle("is-open");
        loginMenuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });
    loginSiteMenu.addEventListener("click", function (event) {
        if (event.target.classList.contains("nav-link")) {
            loginSiteMenu.classList.remove("is-open");
            loginMenuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });
}

function updateClock() {
    loginClock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function scorePassword(password) {
    let score = 0;
    if (password.length >= 8) { score += 1; }
    if (/[A-Z]/.test(password)) { score += 1; }
    if (/[a-z]/.test(password)) { score += 1; }
    if (/\d/.test(password)) { score += 1; }
    if (/[^A-Za-z0-9]/.test(password)) { score += 1; }
    if (password.toLowerCase().indexOf("travel") !== -1) { score -= 1; }
    return Math.max(score, 0);
}

function updateStrengthMeter() {
    const score = scorePassword(loginPassword.value);
    strengthFill.style.width = Math.max(12, score * 20) + "%";
    if (score <= 2) {
        strengthFill.style.backgroundColor = "#ff7f50";
        strengthText.textContent = "Low strength: add length, a number, and a special character.";
    } else if (score <= 4) {
        strengthFill.style.backgroundColor = "#ffb703";
        strengthText.textContent = "Good start: one more strong element will make it better.";
    } else {
        strengthFill.style.backgroundColor = "#118ab2";
        strengthText.textContent = "Strong password: well balanced for a travel account.";
    }
}

function capitalizeWords(value) {
    return value.split(" ").filter(Boolean).map(function (part) {
        return part.charAt(0).toUpperCase() + part.slice(1);
    }).join(" ");
}

function clearLoginInvalidState() {
    [loginEmail, loginPassword].forEach(function (field) {
        if (field) {
            field.classList.remove("is-invalid");
        }
    });
    if (loginFeedback) {
        loginFeedback.classList.remove("is-error");
    }
}

function setLoginInvalidField(field, message) {
    clearLoginInvalidState();
    if (field) {
        field.classList.add("is-invalid");
        field.focus();
    }
    loginFeedback.textContent = message;
    loginFeedback.classList.add("is-error");
}

function validateLoginForm(email, password) {
    if (!email) {
        return { field: loginEmail, message: "Please enter your email before signing in." };
    }
    if (email.indexOf("@") === -1) {
        return { field: loginEmail, message: "Please enter a valid email before signing in." };
    }
    if (!password) {
        return { field: loginPassword, message: "Please enter your password before signing in." };
    }
    if (scorePassword(password) < 3) {
        return { field: loginPassword, message: "Please enter a stronger password before signing in." };
    }
    return null;
}

setupNavigation();
updateClock();
setInterval(updateClock, 1000);

if (loginPassword) {
    loginPassword.addEventListener("input", updateStrengthMeter);
}

if (loginForm) {
    loginForm.addEventListener("input", function () {
        loginFeedback.textContent = "";
        loginFeedback.classList.remove("is-error");
        if (document.activeElement) {
            document.activeElement.classList.remove("is-invalid");
        }
    });

    loginForm.addEventListener("submit", function (event) {
        const email = loginEmail.value.trim().toLowerCase();
        const password = loginPassword.value.trim();
        event.preventDefault();
        const validationResult = validateLoginForm(email, password);
        if (validationResult) {
            setLoginInvalidField(validationResult.field, validationResult.message);
            return;
        }
        clearLoginInvalidState();
        loginFeedback.textContent = "Checking your secure travel vault...";
        setTimeout(function () {
            const displayName = email.split("@")[0].replace(/[._-]/g, " ");
            loginFeedback.textContent = "Welcome back, " + capitalizeWords(displayName) + ". Your saved travel preferences are ready.";
        }, 700);
    });
}
