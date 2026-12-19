
import { Link } from "react-router";
import {
    Sparkles,
    Heart,
    WandSparkles,
    ArrowRight,
    Construction,
    Stars,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#faf9ff] text-gray-900">

            {/* Background decorations */}
            <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-200/40 blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-pink-200/40 blur-[100px]" />

            {/* Navbar */}
            <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-12 lg:px-20">
                <Link to="/" className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                        <WandSparkles size={21} />
                    </div>

                    <span className="text-xl font-bold tracking-tight">
                        Form<span className="text-purple-600">ly.</span>
                    </span>
                </Link>

                <div className="rounded-full border border-purple-100 bg-white/70 px-4 py-2 text-xs font-medium text-purple-600 backdrop-blur">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400" />
                    Something lovely is brewing
                </div>
            </header>

            {/* Main content */}
            <section className="relative z-10 flex flex-1 items-center justify-center px-6 py-12">
                <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">

                    {/* Cute illustration */}
                    <div className="relative mb-9 flex h-56 w-56 items-center justify-center rounded-[3rem] border border-white bg-linear-to-br from-purple-100 via-pink-100 to-purple-50 shadow-xl shadow-purple-100/60 sm:h-64 sm:w-64">

                        <div className="absolute -right-5 top-5 rotate-12 rounded-2xl bg-white p-3 shadow-md">
                            <Sparkles className="text-purple-500" size={24} />
                        </div>

                        <div className="absolute -left-5 bottom-8 -rotate-12 rounded-2xl bg-white p-3 shadow-md">
                            <Heart className="fill-pink-300 text-pink-400" size={23} />
                        </div>

                        <div className="text-center">
                            <div className="text-8xl sm:text-9xl">🧸</div>
                            <div className="mt-2 text-xs font-semibold tracking-widest text-purple-500">
                                CREATING MAGIC
                            </div>
                        </div>

                        <Stars className="absolute left-8 top-7 text-pink-400" size={19} />
                        <Sparkles className="absolute bottom-7 right-8 text-purple-400" size={18} />
                    </div>

                    {/* Label */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
                        <Construction size={15} />
                        Under Construction
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                        A little bit of
                        <span className="text-purple-600"> creativity,</span>
                        <br />
                        a whole lot of
                        <span className="text-pink-500"> magic.</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7 text-gray-500 sm:text-lg">
                        We're putting together something special.
                        A little space where creating beautiful forms
                        feels as easy as a little bit of magic.
                    </p>

                    {/* CTA */}
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                        <Link to="/dashboard" className="flex gap-2 items-center">
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-xl bg-purple-600 px-6 shadow-lg shadow-purple-200 hover:bg-purple-700"
                            >
                                Explore Dashboard
                                <ArrowRight className="ml-2" size={17} />
                            </Button>
                        </Link>
                    </div>

                    <p className="mt-5 text-xs text-gray-400">
                        Good things take a little time. 💜
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-purple-100/70 px-6 py-6 text-xs text-gray-400 sm:flex-row sm:px-12 lg:px-20">
                <p>© {new Date().getFullYear()} Formly. Made with 💜</p>
                <p>Dream it. Create it. Form it.</p>
            </footer>

        </main>
    );
}
