import axios from "axios";
import { useEffect, useState } from "react";

// Interface for Products uploaded by this vendor
interface Product {
    _id: string;
    name: string;
    price: number;
    category: string;
    isAvailable: boolean;
}

// Interface for Active Orders assigned to this vendor
interface VendorOrder {
    _id: string;
    customerName: string;
    items: string;
    totalAmount: number;
    orderStatus: "Preparing" | "Ready for Pickup" | "Delivered";
}

export default function VendorDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<VendorOrder[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    // Vendor shop identity details retrieved from logged-in user session (localStorage)
    const vendorShopName = localStorage.getItem("vendorShopName") || "My Pickle Shop";
    const vendorOwnerName = localStorage.getItem("vendorOwnerName") || "Vendor Owner";

    useEffect(() => {
        fetchVendorData();
    }, []);

    const fetchVendorData = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");

            // Dynamic API calls to fetch products and orders specifically belonging to this vendor
            const productsResponse = await axios.get("http://localhost:5000/api/vendor/products", {
                headers: { Authorization: `Bearer ${token}` }
            });

            const ordersResponse = await axios.get("http://localhost:5000/api/vendor/orders", {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setProducts(productsResponse.data);
            setOrders(ordersResponse.data);
        } catch (error: any) {
            setError(error.response?.data?.message || "Failed to load dynamic vendor data!");
        } finally {
            setLoading(false);
        }
    };

    // Function to change order status to notify Delivery Riders
    const handleMarkAsReady = async (orderId: string) => {
        try {
            const token = localStorage.getItem("token");

            // Update status to "Ready for Pickup" so delivery partner can see it dynamically
            await axios.put(`http://localhost:5000/api/vendor/orders/${orderId}/ready`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setOrders(orders.map(o => o._id === orderId ? { ...o, orderStatus: "Ready for Pickup" } : o));
            alert("Order is packed and ready! Alert sent to nearby delivery riders.");
        } catch (error: any) {
            alert(error.response?.data?.message || "Failed to update order status!");
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-900 p-4 sm:p-6 text-left">

            {/* VENDOR PROFILE HEADER */}
            <div className="border-b border-slate-800 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                        {vendorShopName}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-400">Welcome back, {vendorOwnerName}! Manage your kitchen inventory.</p>
                </div>

                <button
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                    className="w-full sm:w-auto bg-red-500/10 text-red-400 border border-red-500/20 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm hover:bg-red-500 hover:text-white transition-all cursor-pointer text-center">
                    Logout
                </button>
            </div>
            
            {loading && <div className="text-slate-400 font-medium py-4">Loading backend details...</div>}
            {error && <div className="text-red-400 font-medium py-4">{error}</div>}

            {!loading && !error && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* ACTIVE ORDERS SECTION (Left/Main Side) */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight">
                            Incoming Customer Orders
                        </h2>

                        {orders.length === 0 ? (
                            <div className="bg-slate-800/30 border border-slate-800 p-6 rounded-2xl text-center text-slate-500 font-bold text-sm">
                                No active orders at the moment.
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {orders.map((order) => (
                                    <div key={order._id} className="bg-slate-800/50 border-slate-800 p-4 rounded-xl space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="font-mono text-xs text-slate-500">ID: {order._id}</span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                                order.orderStatus === "Preparing" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                            }`}>
                                                {order.orderStatus}
                                            </span>
                                        </div>
                                        <div>
                                            <p>{order.items}</p>
                                            <p>{order.customerName}</p>
                                            <p>Bill: ₹{order.totalAmount}</p>
                                        </div>

                                        {order.orderStatus === "Preparing" && (
                                            <div className="pt-2 border-t border-slate-800/60">
                                                <button 
                                                    onClick={() => handleMarkAsReady(order._id)}
                                                    className="w-full bg-emarald-600 hover:bg-emarald-700 text-white text-xs font-bold py-2 rounded-lg transition-all cursor-pointer text-center">
                                                    Mark as Ready & Call Rider
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Inventory Management Section (Right Side) */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-tight">
                                My Menu Items 🌶️
                            </h2>
                            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded-lg transition-all cursor-pointer">
                                + Add Item
                            </button>
                        </div>

                        <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-4 space-y-3">
                            {products.length === 0 ? (
                                <div className="text-center py-4 text-slate-600 text-xs font-bold">No Products Uploaded Yet.</div>
                            ) : (
                                products.map((product) => (
                                    <div key={product._id} className="flex justify-between items-center p-2.5 bg-slate-900/40 rounded-xl border border-slate-800/40">
                                        <div>
                                            <p className="text-sm font-bold text-white">{product.name}</p>
                                            <p className="text-xs text-slate-500">{product.category} . ₹{product.price}</p>
                                        </div>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                            product.isAvailable ? "bg-emarald-500/10 text-emarald-400" : "bg-red-500/10 text-red-400"
                                        }`}>
                                            {product.isAvailable ? "In Stock" : "Out of Stock"}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
     </div>
    );
}