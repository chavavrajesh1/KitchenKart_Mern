import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
    children: React.ReactElement;
    allowedRoles: ("admin" | "vendor" | "delivery" | "customer")[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const token = localStorage.getItem("token");
    const userRole  = localStorage.getItem("role") as "admin" | "vendor" | "delivery" | "customer" | null;

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (userRole && allowedRoles.includes(userRole)) {
        alert ("Access Denied! You don't have permission for this dashboard.");
        return <Navigate to ="/login" replace />;
    }
    return children;
}