import { API_BASE_URL } from "./config.js";

export async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("flipplay_token");

    const headers = {
        Accept: "application/json",
        ...options.headers
    };

    if (token && options.auth !== false) {
        headers.Authorization = `Bearer ${token}`;
    }


    if (
        options.body &&
        !(options.body instanceof FormData)
    ) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });


    const text = await response.text();

    let result = null;

    if (text) {
        try {
            result = JSON.parse(text);
        } catch {
            result = text;
        }
    }

    if (!response.ok) {
        const error = new Error(
            result?.message || "Terjadi kesalahan pada server."
        );

        error.status = response.status;
        error.data = result;

        throw error;
    }

    return result;
}