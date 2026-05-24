import axiosInstance from "./axiosInstance"

// TypeScript Interfaces:
interface LoginPayload {
    email: string;
    password?: string;
}

interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    phone?: string;
    address: string;
    role: string;
}

export const loginUser = async (authData: LoginPayload): Promise<any> => {
    const response = await axiosInstance.post("/auth/login", authData);

    if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
    }
    return response.data;
};

export const registerUser = async (userData: RegisterPayload): Promise<any> => {
    const response = await axiosInstance.post("/auth/register", userData);
    return response.data;
};

export const getProfile = async (): Promise<any> => {
    const response = await axiosInstance.get("/auth/profile");
    return response.data;
}