import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiChevronLeft, FiClock } from 'react-icons/fi';

export default function ProductsPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    // URL నుండి కేటగిరీ పేరును రీడ్ చేస్తున్నాం (e.g., "Veg Pickles")
    const categoryName = searchParams.get('category') || "";
    
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // బ్యాకెండ్ ఏపిఐ కి డైరెక్ట్‌గా కేటగిరీ ఫిల్టర్ పంపిస్తున్నాం బ్రదర్
        axios.get(`http://localhost:5000/api/products?category=${encodeURIComponent(categoryName)}&limit=100`)
            .then(res => {
                if (res.data && res.data.products) {
                    setProducts(res.data.products);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching filtered products:", err);
                setLoading(false);
            });
    }, [categoryName]);

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8 text-left">
            <div className="max-w-7xl mx-auto">
                
                {/* Back Button & Title */}
                <div className="flex items-center space-x-3 mb-6">
                    <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
                        <FiChevronLeft className="text-xl" />
                    </button>
                    <h1 className="text-xl md:text-2xl font-black text-gray-900">{categoryName} Store</h1>
                </div>

                {loading ? (
                    <div className="text-center py-10 font-bold text-orange-500 animate-pulse">Loading {categoryName}...</div>
                ) : products.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center shadow-sm font-bold text-gray-500">
                        No products available in this category right now. 🥣
                    </div>
                ) : (
                    /* Products Grid - అచ్చం బ్లింకిట్ లాగా */
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {products.map((product) => (
                            <div key={product._id} className="bg-white border border-gray-100 rounded-2xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                                <div className="w-full h-32 flex items-center justify-center p-2 bg-gray-50 rounded-xl mb-2">
                                    <img 
                                        src={product.image || "https://placehold.co/150x150?text=Product"} 
                                        alt={product.name} 
                                        className="max-h-full max-w-full object-contain mix-blend-multiply" 
                                    />
                                </div>
                                <div className="flex items-center space-x-1 text-[9px] font-bold text-gray-400 bg-gray-100 w-fit px-1.5 py-0.5 rounded mb-1">
                                    <FiClock /> <span>18 MINS</span>
                                </div>
                                <h3 className="text-xs sm:text-sm font-bold text-gray-700 line-clamp-2 h-10">{product.name}</h3>
                                <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                                    <span className="text-sm font-extrabold text-gray-900">₹{product.price}</span>
                                    <button className="bg-white border border-green-600 text-green-600 text-xs font-bold px-4 py-1.5 rounded-lg hover:bg-green-50 uppercase shadow-sm transition-all">Add</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}