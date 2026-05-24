import axiosInstance from "./axiosInstance";

export const getAllProducts = async () => {
    const response = await axiosInstance.get("/products/all");
    return response.data;
};