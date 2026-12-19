
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

import { authService } from "@/services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const refreshUser = useCallback(async () => {
        try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
            setError(null);
            return currentUser;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    }, []);

    useEffect(() => {
        let active = true;

        async function initialize() {
            try {
                await authService.initializeCsrf();
                const currentUser = await authService.getCurrentUser();

                if (active) {
                    setUser(currentUser);
                }
            } catch (err) {
                if (active) {
                    setError(err.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        initialize();

        return () => {
            active = false;
        };
    }, []);

    const login = useCallback(async (credential) => {
        const data = await authService.loginWithGoogle(credential);
        setUser(data.user);
        setError(null);
        return data.user;
    }, []);

    const logout = useCallback(async () => {
        await authService.logout();
        setUser(null);
        setError(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                error,
                login,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
