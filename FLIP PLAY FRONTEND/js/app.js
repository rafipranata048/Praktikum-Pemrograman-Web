
import { apiFetch } from "./api.js";

// =============================
// ELEMENT
// =============================

const userName = document.getElementById("userName");
const creatorSection = document.getElementById("creatorSection");
const logoutButton = document.getElementById("logoutButton");
const editModal = document.getElementById("editModal");

// =============================
// VALIDATION HELPER
// =============================

function clearValidationErrors(fields) {
    fields.forEach(({ inputId, errorId }) => {
        const inputElement = document.getElementById(inputId);
        const errorElement = document.getElementById(errorId);

        if (inputElement) {
            inputElement.classList.remove("input-error");
        }

        if (errorElement) {
            errorElement.textContent = "";
        }
    });
}

function showValidationErrors(errors, fields) {
    fields.forEach(({ name, inputId, errorId }) => {
        const inputElement = document.getElementById(inputId);
        const errorElement = document.getElementById(errorId);
        const messages = errors[name];

        if (errorElement) {
            errorElement.textContent = messages
                ? messages.join(", ")
                : "";
        }

        if (inputElement) {
            inputElement.classList.toggle(
                "input-error",
                !!messages
            );
        }
    });
}

const addFields = [
    {
        name: "title",
        inputId: "title",
        errorId: "titleError"
    },
    {
        name: "type",
        inputId: "type",
        errorId: "typeError"
    },
    {
        name: "genre",
        inputId: "genre",
        errorId: "genreError"
    },
    {
        name: "thumbnail",
        inputId: "thumbnail",
        errorId: "thumbnailError"
    }
];

const editFields = [
    {
        name: "title",
        inputId: "editTitle",
        errorId: "editTitleError"
    },
    {
        name: "type",
        inputId: "editType",
        errorId: "editTypeError"
    },
    {
        name: "genre",
        inputId: "editGenre",
        errorId: "editGenreError"
    },
    {
        name: "thumbnail",
        inputId: "editThumbnail",
        errorId: "editThumbnailError"
    }
];

// =============================
// TOAST NOTIFICATION
// =============================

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

// =============================
// CONFIRMATION MODAL
// =============================

const confirmModal = document.getElementById("confirmModal");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");

const cancelConfirmButton = document.getElementById("cancelConfirmButton");
const acceptConfirmButton = document.getElementById("acceptConfirmButton");

let confirmCallback = null;

function showConfirm(title, message, callback) {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;

    confirmCallback = callback;

    confirmModal.hidden = false;
}

function closeConfirm() {
    confirmModal.hidden = true;
    confirmCallback = null;
}

cancelConfirmButton.addEventListener("click", closeConfirm);

acceptConfirmButton.addEventListener("click", () => {
    const callback = confirmCallback;

    closeConfirm();

    if (callback) {
        callback();
    }
});

confirmModal.addEventListener("click", (event) => {
    if (event.target === confirmModal) {
        closeConfirm();
    }
});

// =============================
// AUTHENTICATION
// =============================

const token = localStorage.getItem("flipplay_token");

if (!token) {
    window.location.href = "login.html";
}


async function loadUser() {
    const token = localStorage.getItem("flipplay_token");

    // Periksa token sebelum meminta data pengguna
    if (!token) {
        localStorage.removeItem("flipplay_role");
        localStorage.removeItem("flipplay_user");

        window.location.href = "login.html";
        return;
    }

    try {
        const result = await apiFetch("/auth/me");

        const user = result.user;

        localStorage.setItem(
            "flipplay_user",
            JSON.stringify(user)
        );

        localStorage.setItem(
            "flipplay_role",
            user.role
        );

        userName.textContent = user.nama;

        if (user.role === "creator") {
            creatorSection.hidden = false;
        }

    } catch (error) {
        if (error.status === 401) {
            localStorage.removeItem("flipplay_token");
            localStorage.removeItem("flipplay_role");
            localStorage.removeItem("flipplay_user");

            window.location.href = "login.html";
        } else {
            showToast(error.message, "error");
        }
    }
}


// =============================
// LOGOUT
// =============================

logoutButton.addEventListener("click", (event) => {
    event.preventDefault();

    showConfirm(
        "Konfirmasi Logout",
        "Apakah kamu yakin ingin keluar dari akun FlipPlay?",
        async () => {
            try {
                await apiFetch("/auth/logout", {
                    method: "POST"
                });

            } catch (error) {
                console.error("Logout API:", error.message);

            } finally {
                localStorage.removeItem("flipplay_token");
                localStorage.removeItem("flipplay_role");
                localStorage.removeItem("flipplay_user");

                window.location.href = "login.html";
            }
        }
    );
});

// =============================
// LOAD USER
// =============================

loadUser();


// =============================
// LOAD MEDIA
// =============================

const mediaList = document.getElementById("mediaList");

async function loadMedia() {
    mediaList.innerHTML = "<p>Memuat konten...</p>";

    try {
        const result = await apiFetch("/media", {
            auth: false
        });

        const media = result.data || [];

        if (media.length === 0) {
            mediaList.innerHTML = "<p>Belum ada konten tersedia.</p>";
            return;
        }

        mediaList.innerHTML = "";

        media.forEach((item) => {
            const card = document.createElement("div");
            card.classList.add("media-card");

            const image = item.thumbnail
                ? `<img src="${item.thumbnail}" alt="${item.title}">`
                : "";

            card.innerHTML = `
                ${image}
                <h3></h3>
                <p class="media-type"></p>
                <p class="media-genre"></p>
                <button class="edit-button" type="button">Edit</button>
                <button class="delete-button" type="button">Delete</button>
            `;

            card.querySelector("h3").textContent = item.title;

            card.querySelector(".media-type").textContent =
                `Tipe: ${item.type}`;

            card.querySelector(".media-genre").textContent =
                `Genre: ${item.genre}`;

            if (localStorage.getItem("flipplay_role") === "creator") {

                card.querySelector(".edit-button").addEventListener("click", () => {
                    openEditForm(item);
                });

                card.querySelector(".delete-button").addEventListener("click", () => {
                    deleteMedia(item.id);
                });

            } else {
                card.querySelector(".edit-button").remove();
                card.querySelector(".delete-button").remove();
            }

            mediaList.appendChild(card);
        });

    } catch (error) {
        mediaList.innerHTML = `<p>Gagal memuat konten: ${error.message}</p>`;
    }
}

loadMedia();

// =============================
// ADD MEDIA
// =============================

const mediaForm = document.getElementById("mediaForm");

if (mediaForm) {
    mediaForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("mediaButton");
        const message = document.getElementById("mediaMessage");

        clearValidationErrors(addFields);

        const formData = new FormData();

        formData.append(
            "title",
            document.getElementById("title").value
        );

        formData.append(
            "type",
            document.getElementById("type").value
        );

        formData.append(
            "genre",
            document.getElementById("genre").value
        );

        const thumbnail = document.getElementById("thumbnail").files[0];

        if (thumbnail) {
            formData.append("thumbnail", thumbnail);
        }

        button.disabled = true;
        button.textContent = "Mengunggah...";
        message.textContent = "";

        try {
            await apiFetch("/creator/media", {
                method: "POST",
                body: formData
            });

            showToast("Media berhasil ditambahkan!", "success");

            mediaForm.reset();
            clearValidationErrors(addFields);

            await loadMedia();

        } catch (error) {
            if (error.status === 422 && error.data?.errors) {
                showValidationErrors(error.data.errors, addFields);
            } else {
                message.textContent = error.message;
            }

        } finally {
            button.disabled = false;
            button.textContent = "Tambahkan Konten";
        }
    });
}

// =============================
// OPEN EDIT FORM
// =============================

function openEditForm(item) {
    const editForm = document.getElementById("editMediaForm");

    clearValidationErrors(editFields);

    document.getElementById("editMediaId").value = item.id;
    document.getElementById("editTitle").value = item.title;
    document.getElementById("editType").value = item.type;
    document.getElementById("editGenre").value = item.genre;

    document.getElementById("editThumbnail").value = "";
    document.getElementById("editMediaMessage").textContent = "";

    editForm.hidden = false;
    editModal.hidden = false;
}

// =============================
// EDIT MEDIA
// =============================

const editMediaForm = document.getElementById("editMediaForm");

if (editMediaForm) {
    editMediaForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("editMediaButton");
        const message = document.getElementById("editMediaMessage");

        const id = document.getElementById("editMediaId").value;

        clearValidationErrors(editFields);

        const formData = new FormData();

        formData.append(
            "title",
            document.getElementById("editTitle").value
        );

        formData.append(
            "type",
            document.getElementById("editType").value
        );

        formData.append(
            "genre",
            document.getElementById("editGenre").value
        );

        const thumbnail = document.getElementById("editThumbnail").files[0];

        if (thumbnail) {
            formData.append("thumbnail", thumbnail);
        }

        // Laravel method spoofing
        formData.append("_method", "PUT");

        button.disabled = true;
        button.textContent = "Menyimpan...";
        message.textContent = "";

        try {
            await apiFetch(`/creator/media/${id}`, {
                method: "POST",
                body: formData
            });

            showToast("Media berhasil diperbarui!", "success");

            editMediaForm.reset();
            clearValidationErrors(editFields);

            editMediaForm.hidden = true;
            editModal.hidden = true;

            await loadMedia();

        } catch (error) {
            if (error.status === 422 && error.data?.errors) {
                showValidationErrors(error.data.errors, editFields);
            } else {
                message.textContent = error.message;
            }

        } finally {
            button.disabled = false;
            button.textContent = "Simpan Perubahan";
        }
    });
}

// =============================
// CANCEL EDIT
// =============================

document.getElementById("cancelEditButton")
    ?.addEventListener("click", () => {
        editMediaForm.reset();
        clearValidationErrors(editFields);

        document.getElementById("editMediaMessage").textContent = "";

        editMediaForm.hidden = true;
        editModal.hidden = true;
    });

// =============================
// CLOSE EDIT MODAL
// =============================

editModal.addEventListener("click", (event) => {
    if (event.target === editModal) {
        editMediaForm.reset();
        clearValidationErrors(editFields);

        document.getElementById("editMediaMessage").textContent = "";

        editMediaForm.hidden = true;
        editModal.hidden = true;
    }
});

// =============================
// DELETE MEDIA
// =============================

async function deleteMedia(id) {
    showConfirm(
        "Hapus Konten?",
        "Konten yang dihapus tidak dapat dikembalikan. Apakah kamu yakin?",
        async () => {
            try {
                await apiFetch(`/creator/media/${id}`, {
                    method: "DELETE"
                });

                showToast("Media berhasil dihapus!", "success");

                await loadMedia();

            } catch (error) {
                showToast(
                    `Gagal menghapus media: ${error.message}`,
                    "error"
                );
            }
        }
    );
}
