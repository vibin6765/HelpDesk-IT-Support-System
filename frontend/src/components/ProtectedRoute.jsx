
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRole }) {
    const { user } = useAuth();
    const token = localStorage.getItem("token");

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
