
const API = "/api/auth";

let csrfToken = null;

export const authService = {
    async initializeCsrf() {
        const response = await fetch(`${API}/csrf`, {
            credentials: "include",
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Unable to initialize security token");
        }

        const data = await response.json();
        csrfToken = data.csrfToken;

        return csrfToken;
    },

    async loginWithGoogle(credential) {
        if (!csrfToken) {
            await this.initializeCsrf();
        }

        const response = await fetch(`${API}/google`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-CSRF-Token": csrfToken,
            },
            body: JSON.stringify({ credential }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        csrfToken = data.csrfToken;

        return data;
    },

    async getCurrentUser() {
        const response = await fetch(`${API}/me`, {
            credentials: "include",
            cache: "no-store",
        });

        if (response.status === 401) {
            return null;
        }

        if (!response.ok) {
            throw new Error("Unable to verify session");
        }

        const data = await response.json();

        csrfToken = data.csrfToken;

        return data.user;
    },

    async logout() {
        if (!csrfToken) {
            await this.initializeCsrf();
        }

        const response = await fetch(`${API}/logout`, {
            method: "POST",
            credentials: "include",
            headers: {
                "X-CSRF-Token": csrfToken,
            },
        });

        if (!response.ok) {
            throw new Error("Logout failed");
        }

        csrfToken = null;

        return response.json();
    },
};
