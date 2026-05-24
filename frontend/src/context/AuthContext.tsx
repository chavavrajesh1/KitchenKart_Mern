import { createContext, useContext, useEffect, useState } from "react";
import { getProfile } from "../api/authApi";


interface AuthContextType {
    user: any;
    token: string | null;
    login: (token: string, userData: any) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const checkUserAuth = async () => {
            if (token) {
                try {
                    const data = await getProfile();
                    setUser(data.user);
                } catch (error) {
                    console.error("Auth validation failed", error);
                    logout();
                }
            }
            setLoading(false);
        };
        checkUserAuth();
    },[token]);

    const login = (newToken: string, userData: any) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};