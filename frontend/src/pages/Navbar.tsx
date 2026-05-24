import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  
  // 🚀 Maintain reactive states for auth data
  const [token, setToken] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("User");

  // 🚀 Load auth data dynamically whenever component mounts or updates
  useEffect(() => {
    const loadAuthData = () => {
      setToken(localStorage.getItem("token"));
      setUserRole(localStorage.getItem("role"));
      setUserName(localStorage.getItem("name") || "User");
    };

    // Load initially
    loadAuthData();

    // Listen to localStorage changes (Useful if login happens in another tab or component)
    window.addEventListener("storage", loadAuthData);
    
    return () => {
      window.removeEventListener("storage", loadAuthData);
    };
  }, []);

  // Dynamic Logout Function
  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUserRole(null);
    setUserName("User");
    window.location.href = "/login";
  };

  // Generate links based on the active role in state
  const getRoleLinks = () => {
    switch (userRole) {
      case "admin":
        return [
          { label: "Admin Dashboard", url: "/admin-dashboard" },
          { label: "Manage Vendors", url: "/admin/vendors" },
          { label: "All Orders", url: "/admin/orders" },
        ];
      case "vendor":
        return [
          { label: "Vendor Dashboard", url: "/vendor-dashboard" },
          { label: "My Menu Items", url: "/vendor/products" },
          { label: "Shop Orders", url: "/vendor/orders" },
        ];
      case "delivery":
        return [
          { label: "Rider Portal", url: "/delivery-dashboard" },
          { label: "My Earnings", url: "/delivery/earnings" },
        ];
      case "customer":
      default:
        return [
          { label: "Home", url: "/" },
          { label: "Fresh Vegetables", url: "/category/vegetables" },
          { label: "My Orders", url: "/my-orders" },
          { label: "Cart 🛒", url: "/cart" },
        ];
    }
  };

  const navLinks = token ? getRoleLinks() : [{ label: "Home", url: "/" }];

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-xl font-black text-white uppercase tracking-wider">
              Kitchen<span className="text-emerald-500">Kart</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}

            {/* Right side Profile / Auth Actions */}
            {token ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-slate-800">
                <span className="text-xs text-slate-400 font-medium">
                  Hi, <span className="text-emerald-400 font-bold">{userName}</span> ({userRole})
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <a href="/login" className="text-slate-300 hover:text-white px-3 py-2 text-sm font-medium">Login</a>
                <a href="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all">Register</a>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors cursor-pointer"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown View */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-2 pt-2 pb-4 space-y-1">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="block text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2.5 rounded-lg text-base font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          
          {token ? (
            <div className="pt-4 mt-2 border-t border-slate-800 px-3 space-y-3">
              <div className="text-sm text-slate-400">
                Logged in as: <span className="text-emerald-400 font-bold">{userName}</span> ({userRole})
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer text-center"
              >
                Logout Account
              </button>
            </div>
          ) : (
            <div className="pt-4 mt-2 border-t border-slate-800 px-3 flex flex-col gap-2">
              <a href="/login" className="w-full text-center text-slate-300 hover:text-white py-2 text-sm font-medium">Login</a>
              <a href="/register" className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg text-sm font-bold">Register</a>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}