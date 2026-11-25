
"use strict";


const menuButton = document.querySelector("#menuButton");
const navMenu = document.querySelector("#navMenu");

if (menuButton && navMenu) {
    menuButton.addEventListener("click", () => {
        navMenu.classList.toggle("hidden");

        const isExpanded = !navMenu.classList.contains("hidden");
        menuButton.setAttribute("aria-expanded", String(isExpanded));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (window.matchMedia("(max-width: 767px)").matches) {
                navMenu.classList.add("hidden");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    });
}



const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = "Semua kolom harus diisi.";
            formMessage.className = "text-red-600";
            return;
        }

        formMessage.textContent =
            `Terima kasih, ${name}! Form berhasil diuji.`;

        formMessage.className = "text-green-600";
        contactForm.reset();
    });
}


let animeData = [];
let selectedGenre = "all";
let isLoading = false;

async function loadVibeGrid() {
    const container = document.querySelector("#vibeGridContainer");

    if (!container) {
        console.error("Elemen #vibeGridContainer tidak ditemukan.");
        return;
    }

    try {
        const response = await fetch("./vibe-grid.html");

        if (!response.ok) {
            throw new Error("File vibe-grid.html gagal dimuat.");
        }

        const html = await response.text();
        container.innerHTML = html;

        setupAnimeEvents();
        await loadAnime();
    } catch (error) {
        console.error("Gagal memuat The Vibe Grid:", error);

        container.innerHTML = `
            <section class="px-6 py-10 text-center">
                <p class="text-red-600 mb-4">
                    The Vibe Grid gagal dimuat.
                    Pastikan file vibe-grid.html tersedia.
                </p>
                <button
                    type="button"
                    id="reloadVibeGrid"
                    class="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Muat Ulang Katalog
                </button>
            </section>
        `;

        document
            .querySelector("#reloadVibeGrid")
            ?.addEventListener("click", loadVibeGrid);
    }
}


async function loadAnime() {
    const animeList = document.querySelector("#animeList");
    const loadingMessage = document.querySelector("#loadingMessage");
    const errorMessage = document.querySelector("#errorMessage");
    const emptyMessage = document.querySelector("#emptyMessage");

    if (!animeList || !loadingMessage || !errorMessage) {
        console.error("Elemen The Vibe Grid tidak ditemukan.");
        return;
    }

    loadingMessage.style.display = "block";
    errorMessage.style.display = "none";
    animeList.innerHTML = "";

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    try {
        console.log("Mulai mengambil data anime...");

        const response = await fetch(
            "https://api.tenrai.org/v1/anime?limit=24"
        );

        console.log("Status respons API:", response.status);

        if (!response.ok) {
            throw new Error(`API mengembalikan status ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
            throw new Error("Format data dari API tidak sesuai.");
        }

        animeData = result.data;

        console.log("Jumlah anime berhasil dimuat:", animeData.length);

        renderAnime();

    } catch (error) {
        console.error("Gagal mengambil data anime:", error);

        const errorText = errorMessage.querySelector('[role="alert"]');

        if (errorText) {
            errorText.textContent =
                `Gagal memuat anime: ${error.message}. Periksa koneksi atau coba lagi.`;
        }

        errorMessage.style.display = "block";

    } finally {
        loadingMessage.style.display = "none";
    }
}


function renderAnime() {
    const animeList = document.querySelector("#animeList");
    const animeSearch = document.querySelector("#animeSearch");
    const emptyMessage = document.querySelector("#emptyMessage");

    if (!animeList || !animeSearch || !emptyMessage) return;

    const keyword = animeSearch.value.toLowerCase().trim();

    // Array method: filter()
    const filteredAnime = animeData.filter((anime) => {
        const title = (anime.title || "").toLowerCase();

        const matchesTitle = title.includes(keyword);

        const genres = Array.isArray(anime.genres)
            ? anime.genres
            : [];

    const matchesAura =
        selectedGenre === "all" ||
        (selectedGenre === "Action" &&
        genres.some((genre) => genre.name === "Action")) ||
        (selectedGenre === "Drama" &&
        genres.some((genre) => genre.name === "Drama")) ||
        (selectedGenre === "Binge Mode" &&
        anime.episodes != null &&
        anime.episodes > 1);

    return matchesTitle && matchesAura;
    });

    animeList.innerHTML = filteredAnime.map((anime) => {
        const title = escapeHTML(anime.title || "Judul tidak tersedia");
        const score = anime.score ?? "Belum tersedia";

        const imageURL =
            anime.images?.jpg?.image_url || "";

        const safeImageURL = /^https:\/\/[^\s"'<>]+$/i.test(imageURL)
            ? imageURL
            : "";

        const genres = Array.isArray(anime.genres)
            ? anime.genres
                .map((genre) => escapeHTML(genre.name))
                .join(", ")
            : "";

       
        
        const imageMarkup = safeImageURL
            ? `<img src="${safeImageURL}" alt="${title}" loading="lazy" class="w-full h-36 object-cover">`
            : `<div class="w-full h-36 bg-gray-200 flex items-center justify-center text-xs">Gambar tidak tersedia</div>`;

    return `
        <article class="bg-white rounded-lg shadow-md overflow-hidden">
        ${imageMarkup.replace("h-64", "h-40")}
        <div class="p-3">
            <h3 class="text-base font-bold mb-1">${title}</h3>
            <p class="text-sm text-gray-600 mb-1">Skor: ${score}</p>
            <p class="text-sm text-gray-600 mb-1">
                Episode: ${anime.episodes ?? "Belum diketahui"}
            </p>
            <p class="text-xs text-gray-500">${genres || "Genre belum tersedia"}</p>
        </div>
        </article>
    `;

    }).join("");

    emptyMessage.classList.toggle(
        "hidden",
        filteredAnime.length > 0
    );
}


function escapeHTML(value) {
    return String(value).replace(/[&<> "']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function setupAnimeEvents() {
    const animeSearch = document.querySelector("#animeSearch");
    const genreButtons = document.querySelectorAll("[data-genre]");
    const retryButton = document.querySelector("#retryButton");

    if (animeSearch) {
        animeSearch.addEventListener("input", renderAnime);
    }

    genreButtons.forEach((button) => {
        button.addEventListener("click", () => {
            selectedGenre = button.dataset.genre;

            genreButtons.forEach((genreButton) => {
                const isSelected =
                    genreButton.dataset.genre === selectedGenre;

                genreButton.setAttribute(
                    "aria-pressed",
                    String(isSelected)
                );

                genreButton.classList.toggle(
                    "bg-blue-600",
                    isSelected
                );

                genreButton.classList.toggle(
                    "text-white",
                    isSelected
                );

                genreButton.classList.toggle(
                    "bg-white",
                    !isSelected
                );
            });

            renderAnime();
        });
    });

    if (retryButton) {
        retryButton.addEventListener("click", loadAnime);
    }
}

loadVibeGrid();
