
import { Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout() {
    const { user } = useAuth();
    const location = useLocation();

    const getPageInfo = () => {
        const path = location.pathname;

        if (path === "/admin") {
            return {
                title: "Admin Dashboard",
                subtitle: "Monitor and manage your support operations."
            };
        }

        if (path === "/admin/tickets") {
            return {
                title: "Manage Tickets",
                subtitle: "Track, assign and resolve support requests."
            };
        }

        if (path === "/dashboard") {
            return {
                title: "Dashboard",
                subtitle: `Welcome back, ${user?.name || "User"}! Here's your support overview.`
            };
        }

        if (path === "/tickets/new") {
            return {
                title: "Create New Ticket",
                subtitle: "Submit a new IT support request."
            };
        }

        if (path.startsWith("/tickets/")) {
            return {
                title: "Ticket Details",
                subtitle: "View ticket information and conversations."
            };
        }

        if (path === "/tickets") {
            return {
                title: "My Tickets",
                subtitle: "Track all your submitted support requests."
            };
        }

        return {
            title: "HelpDesk Portal",
            subtitle: "IT Support Management System"
        };
    };

    const pageInfo = getPageInfo();

    return (
        <div className="flex min-h-screen bg-[#F4F7FB] text-slate-800">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Application */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Top Navigation */}
                <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
                    <Navbar />
                </div>

                {/* Main Content */}
                <main className="relative flex-1 overflow-hidden">

                    {/* Background decoration */}
                    <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />

                    <div className="relative mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-7 lg:px-10 lg:py-9">

                        {/* Page Heading */}
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
                                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                                    {user?.role === "admin"
                                        ? "Administration"
                                        : "Support Workspace"}
                                </div>

                                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    {pageInfo.title}
                                </h1>

                                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                                    {pageInfo.subtitle}
                                </p>
                            </div>

                            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:flex">
                                <div className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-xs font-medium text-slate-600">
                                    Workspace Active
                                </span>
                            </div>
                        </div>

                        {/* Page Content */}
                        <div className="min-w-0">
                            <Outlet />
                        </div>

                        {/* Footer */}
                        <footer className="mt-12 border-t border-slate-200 pt-5">
                            <div className="flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
                                <p>
                                    © 2026 HelpDesk. All rights reserved.
                                </p>

                                <p>
                                    IT Support Management System
                                </p>
                            </div>
                        </footer>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;

