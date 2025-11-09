import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const isSuperAdmin = localStorage.getItem("isSuperAdmin") === "true";
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

    if (!isSuperAdmin || !currentUser || currentUser.phone !== "+998901234567") {
        return <Navigate to="/home" replace />; 
    }

    return children; 
};

export default ProtectedRoute;