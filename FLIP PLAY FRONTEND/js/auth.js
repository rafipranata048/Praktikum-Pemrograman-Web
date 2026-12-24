import { apiFetch } from "./api.js";

const toastContainer = document.getElementById("toastContainer");

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");

        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("registerButton");
        const message = document.getElementById("registerMessage");

        const nama = document.getElementById("nama").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const password_confirmation = document.getElementById(
            "password_confirmation"
        ).value;

        button.disabled = true;
        button.textContent = "Memproses...";
        message.textContent = "";

        try {
            const result = await apiFetch("/auth/register", {
                method: "POST",
                auth: false,
                body: JSON.stringify({
                    nama,
                    email,
                    password,
                    password_confirmation
                })
            });

            showToast(result.message, "success");

            setTimeout(() => {
            window.location.href = "login.html";
            }, 1000);

        } catch (error) {
            if (error.status === 422 && error.data?.errors) {
                const errors = Object.values(error.data.errors)
                    .flat()
                    .join("\n");

                message.textContent = errors;
            } else {
                message.textContent = error.message;
            }
        } finally {
            button.disabled = false;
            button.textContent = "Daftar";
        }
    });
}

// ==============================
// LOGIN
// ==============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("loginButton");
        const message = document.getElementById("loginMessage");

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        button.disabled = true;
        button.textContent = "Memproses...";
        message.textContent = "";

        try {
            const result = await apiFetch("/auth/login", {
                method: "POST",
                auth: false,
                body: JSON.stringify({
                    email,
                    password
                })
            });

           
            localStorage.setItem(
                "flipplay_token",
                result.access_token
            );

            localStorage.setItem(
                "flipplay_role",
                result.user.role
            );

            localStorage.setItem(
                "flipplay_user",
                JSON.stringify(result.user)
            );

           showToast(result.message, "success");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } catch (error) {
            message.textContent = error.message;
        } finally {
            button.disabled = false;
            button.textContent = "Login";
        }
    });
}
