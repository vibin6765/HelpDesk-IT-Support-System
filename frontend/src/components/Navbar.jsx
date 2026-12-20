
import { LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
            <div>
                <h2 className="font-semibold text-slate-800">
                    HelpDesk Portal
                </h2>
                <p className="text-xs text-slate-500">
                    IT Support Management System
                </p>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden items-center gap-2 sm:flex">
                    <UserCircle size={22} />
                    <span className="text-sm font-medium">
                        {user?.name}
                    </span>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
                >
                    <LogOut size={17} />
                    Logout
                </button>
            </div>
        </header>
    );
}

export default Navbar;
