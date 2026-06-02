// src/components/layout/Navbar.jsx
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { User, ChevronDown } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [userDropdown, setUserDropdown] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    const isLandingPage = location.pathname === "/";

    const handleLogout = () => {
        logout();
        setUserDropdown(false);
        navigate("/");
    };

    const renderUserArea = () => {
        if (isLandingPage && !user.isLoggedIn) return null;

        if (isLandingPage && user.isLoggedIn) {
            return (
                <div className="p-1.5 rounded-full bg-teal-900/40 border border-teal-700/50">
                    <User size={18} className="text-teal-400 stroke-[2.5]" />
                </div>
            );
        }

        if (!user.isLoggedIn) {
            return (
                <button
                    onClick={() => alert("fitur login belum ada le hahay")}
                    className="p-1.5 rounded-full bg-teal-900/40 border border-teal-700/50 hover:border-teal-500 transition-colors"
                >
                    <User size={18} className="text-teal-400 stroke-[2.5]" />
                </button>
            );
        }

        return (
            <div className="relative">
                <button
                    onClick={() => setUserDropdown(!userDropdown)}
                    className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors p-1"
                >
                    <div className="p-1.5 rounded-full bg-teal-900/40 border border-teal-700/50">
                        <User size={18} className="stroke-[2.5]" />
                    </div>
                    <ChevronDown
                        size={14}
                        className={"text-gray-400 transition-transform duration-200 " + (userDropdown ? "rotate-180" : "")}
                    />
                </button>

                {userDropdown && (
                    <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl py-1 z-50 border border-gray-100">
                        <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-50 truncate">
                            {user.username}
                        </div>
                        <Link
                            to="/akun"
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            onClick={() => setUserDropdown(false)}
                        >
                            Profil Saya
                        </Link>
                        <hr className="my-1 border-gray-100" />
                        <button
                            className="block w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
                            onClick={handleLogout}
                        >
                            Keluar
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f2e2b]/90 backdrop-blur-md border-b border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
                    <div className="w-8 h-8 rounded-lg bg-[#2A8B85] flex items-center justify-center">
                        <span className="text-white text-sm font-bold">R</span>
                    </div>
                    <span className="text-white font-bold text-lg tracking-tight">
                        Ruvida<span className="text-[#2A8B85]">.id</span>
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">

                    {isLandingPage && (
                        <div className="flex items-center gap-8">
                            {["Layanan", "Kelebihan", "Produk"].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => {
                                        const el = document.getElementById(item.toLowerCase());
                                        if (el) el.scrollIntoView({ behavior: "smooth" });
                                    }}
                                    className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}

                    {isLandingPage && (
                        <button
                            onClick={() => navigate("/katalog")}
                            className="bg-[#2A8B85] hover:bg-[#238880] text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors duration-200"
                        >
                            Lihat Katalog
                        </button>
                    )}

                    {!(isLandingPage && !user.isLoggedIn) && (
                        <div className="w-px h-6 bg-gray-600 opacity-60" />
                    )}

                    {renderUserArea()}
                </div>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-white/80 hover:text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {
                menuOpen && (
                    <div className="md:hidden bg-[#0f2e2b] border-t border-white/5 px-4 py-4 flex flex-col gap-4">

                        {isLandingPage && (
                            <>
                                {["Layanan", "Kelebihan", "Produk"].map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => {
                                            const el = document.getElementById(item.toLowerCase());
                                            if (el) el.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200"
                                    >
                                        {item}
                                    </button>
                                ))}
                                <button
                                    onClick={() => { navigate("/katalog"); setMenuOpen(false); }}
                                    className="bg-[#2A8B85] text-white text-sm font-semibold px-5 py-2 rounded-lg w-full"
                                >
                                    Lihat Katalog
                                </button>
                            </>
                        )}

                        {!isLandingPage && user.isLoggedIn && (
                            <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                                <span className="text-white/40 text-xs px-1">{user.username}</span>
                                <Link
                                    to="/akun"
                                    className="text-white/70 hover:text-white text-sm py-1 px-1"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Profil Saya
                                </Link>
                                <button
                                    onClick={() => { handleLogout(); setMenuOpen(false); }}
                                    className="text-left text-red-400 hover:text-red-300 text-sm py-1 px-1"
                                >
                                    Keluar
                                </button>
                            </div>
                        )}

                        {!isLandingPage && !user.isLoggedIn && (
                            <div className="pt-2 border-t border-white/10">
                                <button
                                    onClick={() => { alert("fitur login belum ada le hahay"); setMenuOpen(false); }}
                                    className="text-teal-400 hover:text-teal-300 text-sm"
                                >
                                    Login / Daftar
                                </button>
                            </div>
                        )}
                    </div>
                )
            }
        </nav >
    );
}