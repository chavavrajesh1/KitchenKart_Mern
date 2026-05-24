import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import { useAuth } from "../context/AuthContext";
import ProductsPage from "../pages/ProductsPage";
import KitchenKartNavbar from "../pages/Navbar";

// కొత్తగా ఇంపోర్ట్ చేసుకుంటున్న పేజీలు
import VendorDashboard from "../pages/VendorDashboard";
import AdminDashboard from "../pages/AdminDashboard";

// 🌟 1. కామన్ లేఅవుట్ కాంపోనెంట్ (నవ్‌బార్ తో కూడినది)
function NavbarLayout() {
    return (
        <>
            {/* ఈ మాస్టర్ నవ్‌బార్ లోపల ఆల్రెడీ రోల్ బేస్డ్ లాజిక్ ఉంది కాబట్టి, ఇది యూజర్ ఎవరో గుర్తుపట్టి ఆటోమేటిక్‌గా మారిపోతుంది */}
            <KitchenKartNavbar />
            
            {/* నువ్వు ఓపెన్ చేసే పేజీ (Home, Products, Dashboards) ఇక్కడ లోడ్ అవుతుంది */}
            <Outlet />
        </>
    );
}

// 🛡️ 2. రోల్ బేస్డ్ ప్రొటెక్షన్ గేట్‌కీపర్ (Role-Based Access Control Wrapper)
interface ProtectedRouteProps {
    children: React.ReactElement;
    allowedRoles: ("admin" | "vendor" | "delivery" | "customer")[];
}

function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role") as any;

    // లాగిన్ అవ్వకపోతే గేటు దగ్గరే ఆపి లాగిన్ కి తోసేయ్
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // లాగిన్ అయ్యారు కానీ పర్మిషన్ లేని డాష్‌బోర్డ్ ఓపెన్ చేస్తే హోమ్ కి పంపించేయ్
    if (userRole && !allowedRoles.includes(userRole)) {
        alert("Access Denied! You don't have permission to view this page. ❌");
        return <Navigate to="/" replace />;
    }

    return children;
}

export default function AppRoutes() {
    const { token, loading } = useAuth();
    
    // ఒకవేళ Auth Context లో లోడింగ్ ఇంకా అవుతుంటే ఈ స్క్రీన్ కనిపిస్తుంది
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-brand-bg text-brand-accent font-bold">
                Loading KitchenKart... 🔄
            </div>
        );
    }

    // లోకల్ స్టోరేజ్ లో ఉన్న రోల్ ని బట్టి లాగిన్ అయిన వెండర్/అడ్మిన్ ని ఆటో-రీడైరెక్ట్ చేయడానికి చిన్న లాజిక్
    const savedRole = localStorage.getItem("role");

    return (
        <Router>
            <Routes>
                {/* 🔒 Public Route: లాగిన్ అయినోడు మళ్లీ లాగిన్ పేజీకి వస్తే వాడి రోల్ బట్టి సరైన డాష్‌బోర్డ్ కి పంపించేస్తాం */}
                <Route 
                    path="/login" 
                    element={
                        !token ? <Login/> : 
                        savedRole === "admin" ? <Navigate to="/admin-dashboard" replace /> :
                        savedRole === "vendor" ? <Navigate to="/vendor-dashboard" replace /> :
                        <Navigate to="/" />
                    } 
                />

                {/* 🛠️ Layout Route (దీని లోపల ఉన్న రూట్స్ అన్నింటికీ నవ్‌బార్ వస్తుంది) */}
                <Route element={<NavbarLayout />}>
                    
                    {/* కస్టమర్ లేదా గెస్ట్ చూసే పబ్లిక్ రూట్స్ */}
                    <Route 
                        path="/" 
                        element={
                            savedRole === "vendor" ? <Navigate to="/vendor-dashboard" replace /> :
                            savedRole === "admin" ? <Navigate to="/admin-dashboard" replace /> :
                            <Home />
                        } 
                    />
                    <Route path="/products" element={<ProductsPage />} />

                    {/* 🏪 3. VENDOR DASHBOARD ROUTE (Protected & Linked) */}
                    <Route 
                        path="/vendor-dashboard" 
                        element={
                            <ProtectedRoute allowedRoles={["vendor"]}>
                                <VendorDashboard />
                            </ProtectedRoute>
                        } 
                    />

                    {/* 👑 4. ADMIN DASHBOARD ROUTE (Protected & Linked) */}
                    <Route 
                        path="/admin-dashboard" 
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        } 
                    />

                </Route>

                {/* Wrong Url redirect to home page */}
                <Route path="*" element={<Navigate to="/" replace/>} />
            </Routes>
        </Router>
    );
}