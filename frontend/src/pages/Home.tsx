import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiMenu,
  FiMapPin,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// 🚀 MASTER CATEGORY LIST WITH LOCAL PUBLIC ASSETS PATHS
const CATEGORY_DISPLAY_LIST = [
  {
    dbName: "Veg Pickles",
    displayName: "Veg Pickles",
    img: "/assets/categories/veg-pickles.png",
  },
  {
    dbName: "Non-Veg Pickles",
    displayName: "Non-Veg Pickles",
    img: "/assets/categories/nonveg-pickles.png",
  },
  {
    dbName: "Sweets & Hots",
    displayName: "Sweets & Hots",
    img: "/assets/categories/sweets.png",
  },
  {
    dbName: "Veg Biryanis",
    displayName: "Veg Biryanis",
    img: "/assets/categories/veg-biryani.png",
  },
  {
    dbName: "Non-Veg Biryanis",
    displayName: "Non-Veg Biryanis",
    img: "/assets/categories/biryani.png",
  },
  {
    dbName: "Dairy-Items",
    displayName: "Dairy, Bread & Eggs",
    img: "/assets/categories/dairy.png",
  },
  {
    dbName: "KiranStore",
    displayName: "Atta, Rice & Dal",
    img: "/assets/categories/grocery.png",
  },
  {
    dbName: "Rotis & Pulkas",
    displayName: "Bakery & Biscuits",
    img: "/assets/categories/bakery.png",
  },
  {
    dbName: "Fresh-Vegetables",
    displayName: "Fruits & Vegetables",
    img: "/assets/categories/vegetables.png",
  },
  {
    dbName: "Raw-Meat & Fish",
    displayName: "Chicken, Meat & Fish",
    img: "/assets/categories/meat.png",
  },
  {
    dbName: "Masalas-Powders",
    displayName: "Masala, Oil & More",
    img: "/assets/categories/spices.png",
  },
];

export default function Home() {
  const { token, logout, user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const displayAddress =
    token && user?.address ? user.address : "Select Delivery Location...";

  useEffect(() => {
    // limit=100 తో నీ 27 ప్రొడక్ట్స్ ఒకేసారి లోడ్ అవుతాయి బ్రదర్
    axios
      .get("http://localhost:5000/api/products?limit=100")
      .then((res) => {
        if (res.data && res.data.products) {
          setProducts(res.data.products);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  return (
     <div className="min-h-screen bg-gray-50/50 text-gray-800 font-sans">

      {/* ─── 2. HERO SECTION ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Main Green Banner */}
        <div className="w-full rounded-3xl bg-gradient-to-r from-emerald-800 via-green-800 to-emerald-700 text-white p-8 md:p-12 shadow-sm relative overflow-hidden flex items-center min-h-[220px] md:min-h-[280px]">
          <div className="max-w-xl text-left space-y-4 z-10">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight uppercase">
              Stock up on your <br />
              <span className="text-yellow-400">daily favorites</span>
            </h2>
            <p className="text-xs md:text-sm text-emerald-100 font-medium">
              Get farm-fresh goodness & traditional homemade pickles delivered
              straight to your doorstep.
            </p>
            <button className="bg-white text-emerald-800 font-extrabold px-6 py-2.5 rounded-xl text-sm shadow hover:bg-emerald-50 transition-all uppercase">
              Shop Now
            </button>
          </div>
          
          <div className="absolute right-0 bottom-0 h-[90%] hidden md:block pointer-events-none z-0">
            <img
              src="/assets/banners/hero-side.png"
              alt=""
              className="h-full object-contain mix-blend-lighten"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>

        {/* 3 Promotional Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white p-6 rounded-2xl flex flex-col justify-between items-start min-h-[150px] shadow-sm relative overflow-hidden text-left group">
            <div className="space-y-1 z-10">
              <h3 className="text-xl font-black uppercase tracking-wide">
                Authentic Spices
              </h3>
              <p className="text-xs text-cyan-100">
                Pure spices & blends from Guntur region.
              </p>
            </div>
            <button className="bg-black/20 text-white text-[11px] font-bold px-4 py-1.5 rounded-lg border border-white/20 hover:bg-white hover:text-cyan-700 transition-all uppercase z-10">
              Order Now.
            </button>
            <span className="absolute -right-2 -bottom-2 text-7xl opacity-20 group-hover:scale-110 transition-transform">
              🌶️
            </span>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 text-white p-6 rounded-2xl flex flex-col justify-between items-start min-h-[150px] shadow-sm relative overflow-hidden text-left group">
            <div className="space-y-1 z-10">
              <h3 className="text-xl font-black uppercase tracking-wide">
                Homemade Pickles
              </h3>
              <p className="text-xs text-amber-600 bg-white px-2 py-0.5 rounded font-bold">
                Premium veg & non-veg.
              </p>
            </div>
            <button className="bg-black/20 text-white text-[11px] font-bold px-4 py-1.5 rounded-lg border border-white/20 hover:bg-white hover:text-amber-600 transition-all uppercase z-10">
              Order Now.
            </button>
            <span className="absolute -right-2 -bottom-2 text-7xl opacity-25 group-hover:scale-110 transition-transform">
              🥭
            </span>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 rounded-2xl flex flex-col justify-between items-start min-h-[150px] shadow-sm relative overflow-hidden text-left group">
            <div className="space-y-1 z-10">
              <h3 className="text-xl font-black uppercase tracking-wide">
                Healthy Podulu
              </h3>
              <p className="text-xs text-indigo-100">
                Traditional Idli & Rice powders.
              </p>
            </div>
            <button className="bg-black/20 text-white text-[11px] font-bold px-4 py-1.5 rounded-lg border border-white/20 hover:bg-white hover:text-indigo-600 transition-all uppercase z-10">
              Order Now.
            </button>
            <span className="absolute -right-2 -bottom-2 text-7xl opacity-20 group-hover:scale-110 transition-transform">
              🥣
            </span>
          </div>
        </div>
      </div>

      {/* ─── 3. BROWSE BY CATEGORY GRID ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
        <h2 className="text-lg md:text-xl font-black text-gray-900 mb-5 uppercase tracking-wide">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
          {CATEGORY_DISPLAY_LIST.map((cat, index) => (
            <div
              key={index}
              // 🔥 ఇక్కడ కరెక్ట్ Absolute Path మార్చా బ్రదర్ (/products అని స్లాష్ ఇచ్చా)
              onClick={() =>
                navigate(`/products?category=${encodeURIComponent(cat.dbName)}`)
              }
              className="flex flex-col items-center bg-white border border-gray-100 rounded-2xl p-3 cursor-pointer hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-50 rounded-xl p-2 flex items-center justify-center group-hover:scale-105 transition-transform">
                <img
                  src={cat.img}
                  alt={cat.displayName}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/100x100?text=Food";
                  }}
                />
              </div>
              <span className="text-[11px] font-bold text-gray-600 mt-2.5 leading-tight max-w-[85px] truncate">
                {cat.displayName}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Sliders Area */}
      {loading ? (
        <div className="text-center py-10 font-bold text-orange-500 animate-pulse">
          Loading Products...
        </div>
      ) : (
        <div className="space-y-2">
          {CATEGORY_DISPLAY_LIST.map((cat, index) => {
            const filtered = products.filter(
              (p: any) => p.category === cat.dbName,
            );
            if (filtered.length === 0) return null;
            return (
              <ProductRowSlider
                key={index}
                title={cat.displayName}
                products={filtered}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── 4. SUB-COMPONENT: HORIZONTAL PRODUCT ROW SLIDER ───
function ProductRowSlider({
  title,
  products,
}: {
  title: string;
  products: any[];
}) {
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      sliderRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - clientWidth
            : scrollLeft + clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative text-left group/section">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg md:text-xl font-black text-gray-900">{title}</h2>
        <button className="text-xs font-bold text-green-600 hover:text-green-700 uppercase tracking-wider">
          see all
        </button>
      </div>

      <button
        onClick={() => scroll("left")}
        className="absolute left-5 top-[55%] z-10 bg-white border border-gray-200 p-2 rounded-full shadow-md hover:bg-gray-50 opacity-0 group-hover/section:opacity-100 hidden md:block transition-all"
      >
        <FiChevronLeft />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-5 top-[55%] z-10 bg-white border border-gray-200 p-2 rounded-full shadow-md hover:bg-gray-50 opacity-0 group-hover/section:opacity-100 hidden md:block transition-all"
      >
        <FiChevronRight />
      </button>

      <div
        dynamic-ref={sliderRef}
        ref={sliderRef}
        className="flex space-x-3 overflow-x-auto pb-3 no-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            className="w-[150px] sm:w-[180px] bg-white border border-gray-100 rounded-2xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-all shrink-0"
          >
            {/* 🚀 ఇమేజ్ క్లీన్-అప్: నువ్వు డేటాబేస్ మార్చావు కాబట్టి డైరెక్ట్ క్లీన్ పాత్ వాడుతున్నాం బ్రదర్ */}
            <div className="w-full h-24 sm:h-28 flex items-center justify-center p-2 bg-gray-50 rounded-xl mb-2">
              <img
                src={product.image || "https://placehold.co/150x150?text=Product"}
                alt={product.name}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/150x150?text=KitchenKart";
                }}
              />
            </div>
            <div className="flex items-center space-x-1 text-[9px] font-bold text-gray-400 bg-gray-100 w-fit px-1.5 py-0.5 rounded mb-1">
              <FiClock /> <span>18 MINS</span>
            </div>
            <h3 className="text-xs font-bold text-gray-700 line-clamp-2 h-8 text-left">
              {product.name}
            </h3>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs font-extrabold text-gray-900">
                ₹{product.price}
              </span>
              <button className="bg-white border border-green-600 text-green-600 text-[10px] font-bold px-3 py-1 rounded-lg hover:bg-green-50 uppercase transition-all">
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}