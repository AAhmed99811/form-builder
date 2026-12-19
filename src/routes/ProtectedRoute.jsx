
import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/context/AuthContext";

export function ProtectedRoute() {
    const { user, loading, error } = useAuth();

    if (loading) {
        return (
            <div className="grid min-h-screen place-items-center">
                Checking your session...
            </div>
        );
    }

    if (error) {
        return (
            <div className="grid min-h-screen place-items-center">
                Unable to verify your session. Please refresh.
            </div>
        );
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export function PublicRoute() {
    const { user, loading, error } = useAuth();

    if (loading) {
        return (
            <div className="grid min-h-screen place-items-center">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="grid min-h-screen place-items-center">
                Unable to verify your session. Please refresh.
            </div>
        );
    }

    return user ? <Navigate to="/" replace /> : <Outlet />;
}
