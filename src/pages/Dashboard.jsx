
import { Link } from "react-router";
import {
    Plus,
    FileText,
    Users,
    Eye,
    MoreHorizontal,
    Sparkles,
    Settings,
    LayoutDashboard,
    LogOut,
    ArrowUpRight,
    Clock3,
    FilePlus2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import LogoutButton from "@/components/LogoutButton";
import { useAuth } from "@/context/AuthContext";
import UserAvatar from "@/components/UserAvatar";

const stats = [
    {
        title: "Total Forms",
        value: "12",
        description: "Your created forms",
        icon: FileText,
        color: "text-purple-600",
        bg: "bg-purple-100",
    },
    {
        title: "Total Responses",
        value: "248",
        description: "Across all forms",
        icon: Users,
        color: "text-blue-600",
        bg: "bg-blue-100",
    },
    {
        title: "Published Forms",
        value: "8",
        description: "Currently available",
        icon: Eye,
        color: "text-green-600",
        bg: "bg-green-100",
    },
];

const recentForms = [
    {
        id: "1",
        title: "Customer Feedback",
        description: "Collect feedback from your customers",
        responses: 84,
        status: "Published",
        updated: "2 hours ago",
    },
    {
        id: "2",
        title: "Event Registration",
        description: "Registration form for upcoming events",
        responses: 56,
        status: "Published",
        updated: "Yesterday",
    },
    {
        id: "3",
        title: "Job Application",
        description: "Application form for new candidates",
        responses: 32,
        status: "Draft",
        updated: "2 days ago",
    },
];

export default function Dashboard() {
    const { user } = useAuth();
    console.log(user)

    const firstName = user?.name?.split(" ")[0] || "Creator";

    return (
        <div className="min-h-screen bg-[#faf9ff]">

            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-purple-100 bg-white p-5 lg:flex lg:flex-col">

                <Link to="/" className="mb-10 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                        <Sparkles size={21} />
                    </div>

                    <span className="text-xl font-bold">
                        Form<span className="text-purple-600">ly.</span>
                    </span>
                </Link>

                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Workspace
                </p>

                <nav className="space-y-2">
                    <Link
                        to="/"
                        className="flex items-center gap-3 rounded-xl bg-purple-50 px-4 py-3 font-medium text-purple-700"
                    >
                        <LayoutDashboard size={19} />
                        Dashboard
                    </Link>

                    <Link
                        to="/dashboard/forms"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-500 transition hover:bg-gray-50"
                    >
                        <FileText size={19} />
                        My Forms
                    </Link>

                    <Link
                        to="/dashboard/settings"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-500 transition hover:bg-gray-50"
                    >
                        <Settings size={19} />
                        Settings
                    </Link>
                </nav>

                <div className="mt-auto rounded-2xl bg-linear-to-br from-purple-100 to-pink-100 p-4">
                    <div className="mb-2 text-2xl">✨</div>

                    <h3 className="font-semibold text-gray-800">
                        Keep creating!
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                        Every great idea starts with a simple question.
                    </p>
                </div>
            </aside>

            {/* Main */}
            <main className="min-h-screen lg:ml-64">

                {/* Header */}
                <header className="sticky top-0 z-10 flex items-center justify-between border-b border-purple-100 bg-white/90 px-5 py-4 backdrop-blur sm:px-8">

                    <div>
                        <p className="text-sm text-gray-400">
                            Workspace
                        </p>
                        <h2 className="font-semibold text-gray-800">
                            Dashboard
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-semibold text-gray-800">
                                {user?.name || "Creator"}
                            </p>
                            <p className="text-xs text-gray-400">
                                {user?.email || ""}
                            </p>
                        </div>

                        <UserAvatar user={user} />

                        <LogoutButton />
                    </div>
                </header>

                <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">

                    {/* Welcome section */}
                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="mb-2 text-sm font-medium text-purple-600">
                                Your creative space ✨
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                                Hey, {firstName}! 👋
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Ready to create something wonderful today?
                            </p>
                        </div>

                        <Link to="/dashboard/forms/new">
                            <Button asChild className="rounded-xl bg-purple-600 hover:bg-purple-700">
                                <Plus className="mr-2 h-4 w-4" />
                                Create New Form
                            </Button>
                        </Link>
                    </section>

                    {/* Stats */}
                    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <Card key={stat.title} className="rounded-2xl border-purple-100 shadow-sm">
                                    <CardContent className="flex items-center justify-between p-5">
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                {stat.title}
                                            </p>

                                            <h2 className="mt-2 text-3xl font-bold">
                                                {stat.value}
                                            </h2>

                                            <p className="mt-1 text-xs text-gray-400">
                                                {stat.description}
                                            </p>
                                        </div>

                                        <div className={`rounded-2xl p-3 ${stat.bg}`}>
                                            <Icon className={stat.color} size={23} />
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </section>

                    {/* Quick action */}
                    <section className="overflow-hidden rounded-3xl bg-linear-to-r from-purple-600 to-violet-500 p-6 text-white sm:p-8">
                        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                            <div>
                                <Badge className="mb-3 border-0 bg-white/20 text-white hover:bg-white/20">
                                    <Sparkles className="mr-1 h-3 w-3" />
                                    Quick start
                                </Badge>

                                <h2 className="text-2xl font-bold">
                                    Have an idea for a form?
                                </h2>

                                <p className="mt-2 max-w-md text-sm text-purple-100">
                                    Bring your ideas to life with beautiful,
                                    customizable forms.
                                </p>
                            </div>

                            <Link to="/dashboard/forms/new">
                                <Button
                                    asChild
                                    variant="secondary"
                                    className="w-fit rounded-xl bg-white text-purple-700 hover:bg-purple-50"
                                >
                                    Start building
                                    <ArrowUpRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </section>

                    {/* Recent forms */}
                    <section>
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold">
                                    Recent Forms
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Your latest creations
                                </p>
                            </div>

                            <Link to="/dashboard/forms">
                                <Button asChild variant="ghost" className="text-purple-600">
                                    View all
                                    <ArrowUpRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>

                        <div className="grid gap-4">
                            {recentForms.map((form) => (
                                <Card
                                    key={form.id}
                                    className="rounded-2xl border-purple-100 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">

                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                                <FilePlus2 size={22} />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-gray-800">
                                                    {form.title}
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    {form.description}
                                                </p>

                                                <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <Users size={13} />
                                                        {form.responses} responses
                                                    </span>

                                                    <span className="flex items-center gap-1">
                                                        <Clock3 size={13} />
                                                        {form.updated}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-3 sm:justify-end">
                                            <Badge
                                                variant="outline"
                                                className={
                                                    form.status === "Published"
                                                        ? "border-green-200 bg-green-50 text-green-700"
                                                        : "border-orange-200 bg-orange-50 text-orange-700"
                                                }
                                            >
                                                {form.status}
                                            </Badge>

                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal size={19} />
                                            </Button>
                                        </div>

                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* Footer */}
                    <footer className="border-t border-purple-100 py-6 text-center text-xs text-gray-400">
                        Made with 💜 and a little bit of magic.
                    </footer>

                </div>
            </main>
        </div>
    );
}
