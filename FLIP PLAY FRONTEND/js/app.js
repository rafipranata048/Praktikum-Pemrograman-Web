import { apiFetch } from "./api.js";


const userName = document.getElementById("userName");
const creatorSection = document.getElementById("creatorSection");
const logoutButton = document.getElementById("logoutButton");


const token = localStorage.getItem("flipplay_token");

if (!token) {
    alert("Silakan login terlebih dahulu.");
    window.location.href = "login.html";
}


async function loadUser() {
    try {
        const result = await apiFetch("/auth/me");

        const user = result.user;

        // Simpan informasi pengguna terbaru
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

            alert("Sesi berakhir. Silakan login kembali.");
            window.location.href = "login.html";
        } else {
            alert(error.message);
        }
    }
}


logoutButton.addEventListener("click", async (event) => {
    event.preventDefault();

    const confirmation = confirm(
        "Apakah kamu yakin ingin logout?"
    );

    if (!confirmation) return;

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
});


if (token) {
    loadUser();
}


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

            // Tombol edit hanya ditampilkan untuk creator
            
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

const mediaForm = document.getElementById("mediaForm");

if (mediaForm) {
    mediaForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("mediaButton");
        const message = document.getElementById("mediaMessage");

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
            const result = await apiFetch("/creator/media", {
                method: "POST",
                body: formData
            });

            alert("Media berhasil ditambahkan!");

            mediaForm.reset();

            
            await loadMedia();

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
            button.textContent = "Tambahkan Konten";
        }
    });
}


function openEditForm(item) {
    const editForm = document.getElementById("editMediaForm");

    document.getElementById("editMediaId").value = item.id;
    document.getElementById("editTitle").value = item.title;
    document.getElementById("editType").value = item.type;
    document.getElementById("editGenre").value = item.genre;

    document.getElementById("editThumbnail").value = "";
    document.getElementById("editMediaMessage").textContent = "";

    editForm.hidden = false;

    editForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


const editMediaForm = document.getElementById("editMediaForm");

if (editMediaForm) {
    editMediaForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("editMediaButton");
        const message = document.getElementById("editMediaMessage");

        const id = document.getElementById("editMediaId").value;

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

            alert("Media berhasil diperbarui!");

            editMediaForm.reset();
            editMediaForm.hidden = true;

            await loadMedia();

        } catch (error) {
            if (error.status === 422 && error.data?.errors) {
                message.textContent = Object.values(error.data.errors)
                    .flat()
                    .join("\n");
            } else {
                message.textContent = error.message;
            }
        } finally {
            button.disabled = false;
            button.textContent = "Simpan Perubahan";
        }
    });
}

// Tombol batal
document.getElementById("cancelEditButton")
    ?.addEventListener("click", () => {
        editMediaForm.reset();
        editMediaForm.hidden = true;
    });


async function deleteMedia(id) {
    const confirmation = confirm(
        "Apakah kamu yakin ingin menghapus konten ini?"
    );

    if (!confirmation) return;

    try {
        await apiFetch(`/creator/media/${id}`, {
            method: "DELETE"
        });

        alert("Media berhasil dihapus!");

        // Perbarui daftar media
        await loadMedia();

    } catch (error) {
        alert(`Gagal menghapus media: ${error.message}`);
    }
}
