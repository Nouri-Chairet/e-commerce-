import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, ShoppingBag, User, LogOut, LayoutDashboard, Package } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const nav = useNavigate();
  const [params] = useSearchParams();

  const { user, logout } = useAuth();
  const { count } = useCart();

  const [q, setQ] = useState(params.get("search") || "");
  const [openUser, setOpenUser] = useState(false);
  const dropdownRef = useRef(null);

  const isLogged = !!user;
  const isAdmin = user?.role === "admin";

  const cartCount = useMemo(() => Number(count || 0), [count]);

  useEffect(() => {
    function onClick(e) {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(e.target)) setOpenUser(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    setQ(params.get("search") || "");
  }, [params]);

  function onSubmit(e) {
    e.preventDefault();
    const value = q.trim();
    nav(value ? `/shop?search=${encodeURIComponent(value)}` : "/shop");
  }

  async function onLogout() {
    try {
      await logout();
    } finally {
      setOpenUser(false);
      nav("/");
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-[#e8e0d3]/50 shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* LEFT */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3a3a3a]">
            <Link className="hover:text-[#d4a574] transition-colors duration-200" to="/">Home</Link>
            <Link className="hover:text-[#d4a574] transition-colors duration-200" to="/shop">Shop</Link>
            <Link className="hover:text-[#d4a574] transition-colors duration-200" to="/last-arrivals">Last Arrivals</Link>

            {/* ✅ Mes commandes visible si connecté */}
            {isLogged && (
              <Link className="hover:text-[#1a1a1a] transition flex items-center gap-2" to="/orders">
                <Package className="h-4 w-4" />
                Mes commandes
              </Link>
            )}
          </nav>

          {/* CENTER BRAND */}
          <Link
            to="/"
            className="flex-1 md:flex-none text-center md:text-left select-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-3xl font-semibold tracking-tight text-[#1a1a1a] hover:text-[#d4a574] transition-colors duration-200">
              SancyMode
            </span>
          </Link>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            {/* SEARCH */}
            <form onSubmit={onSubmit} className="hidden sm:flex items-center">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6b6b6b]" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rechercher..."
                  className="h-11 w-64 rounded-full border border-[#e8e0d3] bg-white pl-11 pr-4 text-sm text-[#1a1a1a] placeholder:text-[#6b6b6b] outline-none focus:border-[#d4a574] focus:ring-2 focus:ring-[#d4a574]/20 transition-all"
                />
              </div>
            </form>

            {/* CART */}
            <Link
              to="/cart"
              className="relative grid place-items-center h-11 w-11 rounded-full border border-[#e8e0d3] hover:bg-[#faf8f3] hover:border-[#d4a574] transition-all duration-200"
              title="Cart"
            >
              <ShoppingBag className="h-5 w-5 text-[#3a3a3a]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#d4a574] text-white text-xs font-semibold grid place-items-center shadow-sm">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* AUTH */}
            {!isLogged ? (
              <Link
                to="/login"
                className="h-11 px-5 rounded-full border-2 border-[#d4a574] text-sm font-medium text-[#d4a574] hover:bg-[#d4a574] hover:text-white transition-all duration-200 grid place-items-center"
              >
                Connexion
              </Link>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setOpenUser((v) => !v)}
                  className="h-11 px-4 rounded-full border border-[#e8e0d3] hover:bg-[#faf8f3] hover:border-[#d4a574] transition-all duration-200 flex items-center gap-2"
                >
                  <User className="h-4 w-4 text-[#3a3a3a]" />
                  <span className="max-w-[120px] truncate text-sm font-medium text-[#1a1a1a]">
                    {user?.name || "User"}
                  </span>

                  {isAdmin && (
                    <span className="ml-1 rounded-full bg-[#d4a574] text-white text-[10px] font-semibold px-2 py-1">
                      Admin
                    </span>
                  )}
                </button>

                {openUser && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#e8e0d3] bg-white shadow-xl overflow-hidden">
                    <Link
                      to="/orders"
                      onClick={() => setOpenUser(false)}
                      className="px-4 py-3 text-sm text-[#3a3a3a] hover:bg-[#faf8f3] hover:text-[#d4a574] flex items-center gap-2 transition-colors"
                    >
                      <Package className="h-4 w-4" />
                      Mes commandes
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setOpenUser(false)}
                        className="px-4 py-3 text-sm text-[#3a3a3a] hover:bg-[#faf8f3] hover:text-[#d4a574] flex items-center gap-2 transition-colors"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={onLogout}
                      className="w-full px-4 py-3 text-sm text-[#3a3a3a] hover:bg-[#faf8f3] hover:text-[#d4a574] flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MOBILE quick */}
            <Link
              to="/shop"
              className="md:hidden h-10 px-3 rounded-full border border-[#e0d5c5] hover:bg-[#efe7dd] transition text-sm grid place-items-center"
              title="Shop"
            >
              Shop
            </Link>
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="sm:hidden pb-3">
          <form onSubmit={onSubmit}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6b6b6b]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher..."
                className="h-11 w-full rounded-full border border-[#e8e0d3] bg-white pl-11 pr-4 text-sm text-[#1a1a1a] placeholder:text-[#6b6b6b] outline-none focus:border-[#d4a574] focus:ring-2 focus:ring-[#d4a574]/20 transition-all"
              />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
