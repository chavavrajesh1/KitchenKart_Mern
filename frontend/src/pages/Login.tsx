import React, { useState } from "react";
import { loginUser, registerUser } from "../api/authApi"; 
import { useAuth } from "../context/AuthContext";

export default function Login() {
  // ─── 1. టోగుల్ మరియు ఫామ్ స్టేట్స్ ───
  const [isLoginMode, setIsLoginMode] = useState(true); // true = లాగిన్, false = రిజిస్టర్
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");

  // 🚀 FIX 1: userState ని useState గా మార్చాం
  const [role, setRole] = useState<"customer" | "vendor" | "delivery" | "admin">("customer"); 
  const [identifier, setIdentifier] = useState(""); // లాగిన్ కోసం ఈమెయిల్ లేదా ఫోన్ నెంబర్

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  // ─── 2. సబ్మిట్ హ్యాండ్లర్ ───
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLoginMode) {
        // 🔐 లాగిన్ ప్రాసెస్
        // 🚀 FIX 2: యూజర్ టైప్ చేసిన ఐడెంటిఫైయర్ ఈమెయిలా లేక ఫోన్ నంబరా అని చెక్ చేసి పేలాడ్ బిల్డ్ చేస్తాం
        const loginPayload: any = { password, role };
        
        if (identifier.includes("@")) {
          loginPayload.email = identifier;
        } else {
          loginPayload.phone = identifier; // ఒకవేళ ఫోన్ నెంబర్ ఇస్తే
        }

        const data: any = await loginUser(loginPayload);
        if (data && data.token) {
          login(data.token, data.user);
        }
      } else {
        // 📝 రిజిస్ట్రేషన్ ప్రాసెస్
        // 🚀 FIX 3: రిజిస్టర్ అయ్యేటప్పుడు కూడా 'role' మరియు 'email' పంపుతున్నాం
        const data: any = await registerUser({
          name,
          email,
          password,
          address,
          role // బ్యాకెండ్ కి యూజర్ ఏ రోల్ తో జాయిన్ అవుతున్నాడో తెలుస్తుంది
        });
        if (data && data.token) {
          login(data.token, data.user);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg">
      {/* ─── LEFT BLOCK: BRAND BANNER ─── */}
      <div className="relative hidden w-1/2 bg-brand-accent p-12 lg:flex flex-col justify-between items-start overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-tr from-purple-700 to-brand-accent opacity-90" />

        <img
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800"
          alt="Kitchen Setup"
          className="absolute inset-0 h-full w-full object-cover mix-blend-overlay opacity-40"
        />

        <div className="relative z-10">
          <h1 className="text-4xl font-black text-white m-0!">KitchenKart 🛒</h1>
          <p className="mt-2 text-purple-100 font-medium">Smart Way to Manage Your Kitchen Essentials.</p>
        </div>

        <div className="relative z-10 mt-auto">
          <blockquote className="text-lg italic text-purple-100">
            "Fresh ingredients and premium tools, delivered to your kitchen workspace seamlessly."
          </blockquote>
          <p className="mt-2 text-sm font-bold text-white opacity-75">— KitchenKart Team</p>
        </div>
      </div>

      {/* ─── RIGHT BLOCK: LOGIN / REGISTER FORM ─── */}
      <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
        <div className="w-full max-w-md rounded-2xl border border-brand-border bg-brand-bg p-8 shadow-xl">
          
          {/* డైనామిక్ హెడింగ్ సెక్షన్ */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-brand-accent lg:hidden">KitchenKart 🛒</h2>
            <h2 className="text-3xl font-extrabold text-brand-heading hidden lg:block">
              {isLoginMode ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="mt-2 text-sm text-brand-text">
              {isLoginMode ? "Sign in to manage your kitchen orders" : "Register to start your kitchen journey"}
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-500 border border-red-500/20 text-left">
              {error}
            </div>
          )}

          {/* ─── ROLE SELECTOR TABS ─── */}
          <div className="grid grid-cols-4 gap-1 bg-gray-100/80 p-1 rounded-xl mt-6 mb-2">
            {(["customer", "vendor", "delivery", "admin"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRole(r);
                  setError(""); 
                }}
                className={`py-2 text-[10px] sm:text-xs font-bold uppercase rounded-lg transition-all cursor-pointer ${
                  role === r
                    ? "bg-brand-accent text-white shadow-sm" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {r === "delivery" ? "Delivery" : r}
              </button>
            ))}
          </div>

          <form className="mt-6 space-y-4 text-left" onSubmit={handleSubmit}>
            
            {/* రిజిస్టర్ మోడ్‌లో ఉన్నప్పుడు మాత్రమే FULL NAME బాక్స్ వస్తుంది */}
            {!isLoginMode && (
              <div>
                <label className="block text-sm font-medium text-brand-heading">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-brand-heading focus:border-brand-accent focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
            )}

            {/* 🚀 డైనామిక్ ఇన్‌పుట్ బాక్స్: లాగిన్ లో Identifier వాడుతాం, రిజిస్టర్ లో ఎప్పుడూ Email వాడుతాం */}
            {isLoginMode ? (
              <div>
                <label className="block text-sm font-medium text-brand-heading">Email Address or Phone Number</label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-brand-heading focus:border-brand-accent focus:outline-none transition-colors"
                  placeholder="you@example.com or 98765xxxxx"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-brand-heading">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-brand-heading focus:border-brand-accent focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            )}

            {/* Password బాక్స్ రెండింటికీ సేమే */}
            <div>
              <label className="block text-sm font-medium text-brand-heading">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-brand-heading focus:border-brand-accent focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            {/* రిజిస్టర్ మోడ్‌లో ఉన్నప్పుడు మాత్రమే DELIVERY ADDRESS బాక్స్ వస్తుంది */}
            {!isLoginMode && (
              <div>
                <label className="block text-sm font-medium text-brand-heading">Delivery Address</label>
                <textarea
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-brand-heading focus:border-brand-accent focus:outline-none transition-colors h-24 resize-none"
                  placeholder="Enter your flat/house number, area, and city..."
                />
              </div>
            )}

            {/* డైనామిక్ బటన్ టెక్స్ట్ */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full cursor-pointer rounded-xl bg-brand-accent py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Processing..." : isLoginMode ? "Sign In" : "Sign Up"}
            </button>
          </form>

          {/* TOGGLE AUTH MODE LINK సెక్షన్ */}
          <div className="text-center mt-6 pt-4 border-t border-brand-border text-sm">
            <p className="text-brand-text">
              {isLoginMode ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                onClick={() => {
                  setIsLoginMode(!isLoginMode);
                  setError(""); 
                }}
                className="text-brand-accent font-bold hover:underline transition-all ml-1 cursor-pointer"
              >
                {isLoginMode ? "Register here" : "Login here"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}