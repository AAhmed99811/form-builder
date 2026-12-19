
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import {
    ArrowLeft,
    ArrowRight,
    Home,
    FileQuestion,
    Sparkles,
} from "lucide-react";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#faf9ff] px-6 py-12">
            {/* Background decorations */}
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />

            <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center">

                {/* Illustration */}
                <div className="relative mb-8 flex h-52 w-52 items-center justify-center rounded-[2.5rem] bg-linear-to-br from-purple-100 to-pink-100 shadow-inner">
                    <span className="text-[110px] leading-none">🧸</span>

                    <Sparkles className="absolute right-5 top-5 h-7 w-7 text-purple-400" />
                    <span className="absolute bottom-5 left-5 text-2xl">✨</span>
                    <span className="absolute left-5 top-7 text-xl">⭐</span>
                </div>

                {/* Error code */}
                <div className="mb-3 flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-sm font-medium text-purple-600">
                    <FileQuestion className="h-4 w-4" />
                    Error 404
                </div>

                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
                    Oops!
                    <span className="text-purple-500"> Lost?</span>
                </h1>

                <p className="mt-5 max-w-sm text-base leading-7 text-gray-500">
                    Looks like this page went on a little adventure
                    and forgot to leave a forwarding address.
                </p>

                <p className="mt-2 text-sm text-gray-400">
                    Don't worry, we'll help you find your way back!
                </p>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Go Back
                    </Button>

                    <Link to="/">
                        <Button
                            asChild
                            className="rounded-xl bg-purple-600 text-white hover:bg-purple-700"
                        >
                            <Home className="mr-2 h-4 w-4" />
                            Back to Home
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                <div className="mt-12 text-xs text-gray-400">
                    Made with 💜 — Your Form Builder
                </div>
            </div>
        </main>
    );
}
