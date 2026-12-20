
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Ticket,
    PlusCircle,
    Headset,
    Settings,
    UserRound,
    LogOut,
    ShieldCheck,
    ChevronRight,
    CircleHelp
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Sidebar() {
    const { user, logout } = useAuth();

    const isAdmin = user?.role === "admin";

    const mainLinks = isAdmin
        ? [
            {
                name: "Dashboard",
                path: "/admin",
                icon: LayoutDashboard,
                end: true
            },
            {
                name: "Manage Tickets",
                path: "/admin/tickets",
                icon: Ticket
            }
        ]
        : [
            {
                name: "Dashboard",
                path: "/dashboard",
                icon: LayoutDashboard,
                end: true
            },
            {
                name: "My Tickets",
                path: "/tickets",
                icon: Ticket
            },
            {
                name: "Create Ticket",
                path: "/tickets/new",
                icon: PlusCircle
            }
        ];

    return (
        <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#142B4B] text-white shadow-xl">

            {/* Logo */}
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-950/30">
                    <Headset size={25} />
                </div>

                <div>
                    <h1 className="text-xl font-bold tracking-wide">
                        HelpDesk
                    </h1>
                    <p className="text-[10px] font-medium tracking-[2px] text-blue-200">
                        SUPPORT PORTAL
                    </p>
                </div>
            </div>

            {/* User / Admin Information */}
            <div className="mx-4 mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold uppercase">
                    {user?.name?.charAt(0) || "U"}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                        {user?.name || "User"}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1 text-xs capitalize text-blue-200">
                        {isAdmin && <ShieldCheck size={12} />}
                        {user?.role || "User"} Account
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="mt-8 flex-1 px-4">

                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
                    Main Menu
                </p>

                <div className="space-y-2">
                    {mainLinks.map(({ name, path, icon: Icon, end }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={end}
                            className={({ isActive }) =>
                                `group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                                    isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span className="flex items-center gap-3">
                                        <Icon size={19} />
                                        {name}
                                    </span>

                                    <ChevronRight
                                        size={15}
                                        className={`transition-transform ${
                                            isActive
                                                ? "opacity-100"
                                                : "opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                                        }`}
                                    />
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* Additional menu section */}
                <div className="mt-9">
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
                        Account
                    </p>

                    <div className="space-y-2">
                        <div className="flex cursor-default items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 opacity-80">
                            <UserRound size={19} />
                            <span>My Profile</span>
                            <span className="ml-auto text-[9px] text-slate-400">
                                SOON
                            </span>
                        </div>

                        <div className="flex cursor-default items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 opacity-80">
                            <Settings size={19} />
                            <span>Settings</span>
                            <span className="ml-auto text-[9px] text-slate-400">
                                SOON
                            </span>
                        </div>

                        <div className="flex cursor-default items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 opacity-80">
                            <CircleHelp size={19} />
                            <span>Help & Support</span>
                            <span className="ml-auto text-[9px] text-slate-400">
                                SOON
                            </span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Logout */}
            <div className="border-t border-white/10 p-4">
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition-all duration-200 hover:bg-red-500/10 hover:text-red-200"
                >
                    <LogOut size={19} />
                    Logout
                </button>

                <p className="mt-4 text-center text-[10px] text-slate-500">
                    HelpDesk Portal © 2026
                </p>
            </div>

        </aside>
    );
}

export default Sidebar;

