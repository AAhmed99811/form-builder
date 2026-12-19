
import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";

import { useAuth } from "@/context/AuthContext";

import { Sparkles, ShieldCheck } from "lucide-react";

export default function Login() {
    const buttonRef = useRef(null);
    const navigate = useNavigate();

    const { login, user, loading } = useAuth();

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [googleReady, setGoogleReady] = useState(false);

    useEffect(() => {
        if (loading || user) return;

        let active = true;
        let script;

        const initializeGoogle = () => {
            if (!active || !window.google || !buttonRef.current) return;

            window.google.accounts.id.initialize({
                client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,

                callback: async (response) => {
                    try {
                        setSubmitting(true);
                        setError("");

                        await login(response.credential);

                        navigate("/", { replace: true });
                    } catch (err) {
                        setError(err.message || "Authentication failed");
                    } finally {
                        setSubmitting(false);
                    }
                },
            });

            buttonRef.current.innerHTML = "";

            window.google.accounts.id.renderButton(
                buttonRef.current,
                {
                    theme: "outline",
                    size: "large",
                    shape: "pill",
                    text: "continue_with",
                    width: 300,
                }
            );

            setGoogleReady(true);
        };

        if (window.google) {
            initializeGoogle();
        } else {
            script = document.querySelector(
                'script[src="https://accounts.google.com/gsi/client"]'
            );

            if (script?.dataset.loaded === "true") {
                initializeGoogle();
            } else {
                const handleLoad = () => {
                    if (script) script.dataset.loaded = "true";
                    initializeGoogle();
                };

                script?.addEventListener("load", handleLoad);

                // Handle script errors without falsely reporting login.
                const handleError = () => {
                    if (active) setError("Google sign-in could not be loaded.");
                };

                script?.addEventListener("error", handleError);

                return () => {
                    active = false;
                    script?.removeEventListener("load", handleLoad);
                    script?.removeEventListener("error", handleError);
                };
            }
        }

        return () => {
            active = false;
        };
    }, [loading, user, login, navigate]);

    if (loading) {
        return (
            <div className="grid min-h-screen place-items-center">
                Loading...
            </div>
        );
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#faf9ff] px-5">
            <div className="w-full max-w-md rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100/50">

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                    <Sparkles size={32} />
                </div>

                <h1 className="text-3xl font-bold">
                    Welcome back!
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Your creative space is waiting.
                    Sign in to continue building something wonderful.
                </p>

                <div className="mt-8 flex min-h-12 justify-center">
                    <div ref={buttonRef} />
                </div>

                {!googleReady && !error && (
                    <p className="mt-3 text-xs text-gray-400">
                        Preparing secure Google sign-in...
                    </p>
                )}

                {submitting && (
                    <p className="mt-4 text-sm text-purple-600">
                        Signing you in...
                    </p>
                )}

                {error && (
                    <p className="mt-4 text-sm text-red-500">
                        {error}
                    </p>
                )}

                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <ShieldCheck size={15} />
                    Secure authentication powered by Google
                </div>
            </div>
        </main>
    );
}
