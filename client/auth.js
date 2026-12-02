



const toggleButtons = document.querySelectorAll(".togglePassword");

toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () =>{
        const targetId = btn.getAttribute("data-target");

        if(!targetId) return ;

        const targetInput = document.getElementById(targetId);

        if(targetId) {
            const isHidden = targetInput.getAttribute("type") === "password";

            targetInput.setAttribute("type", isHidden ? "text" : "password");
            btn.setAttribute("name", isHidden ? "eye-off-outline" : "eye-outline");
        }
    });
});

const signInForm = document.getElementById("signInForm");

    if(signInForm) {
        
        signInForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const emailInput = document.getElementById("email");
            const passwordInput = document.getElementById("password");
            const email = emailInput ? emailInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";

            if (email && password) {

                localStorage.setItem("2bdone_session", email);
                
                window.location.href = "todo.html";
            }
        });
    }
    
const signUpForm = document.getElementById("signUpForm");

if(signUpForm) {

    const errorMsg = document.getElementById("errorMsg");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirmPassword");

    const clearError = () => {
        if(errorMsg) {
            errorMsg.textContent = "";
        }
    }

    if(passwordInput) {
        passwordInput.addEventListener("input", clearError);
    }
    if(confirmInput) {
        confirmInput.addEventListener("input", clearError);
    }

    signUpForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullNameInput = document.getElementById("fullName");
        const emailInput = document.getElementById("email");

        const fullName = fullNameInput ? fullNameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const password = passwordInput ? passwordInput.value : "";
        const confirmPassword = confirmInput ? confirmInput.value : "";

        if(password !== confirmPassword) {
            if(errorMsg){
                errorMsg.textContent = "Passwords do not match. Please verify and try again";
            }

            if(confirmInput) {
                confirmInput.focus();
            }
            return;
        }

        if (fullName && email && password) {
            localStorage.setItem("2bdone_session",email);
            localStorage.setItem("2bdone_username",fullName);
            window.location.href = "todo.html";
        }

    });

}

document.getElementById("year").textContent = new Date().getFullYear();

