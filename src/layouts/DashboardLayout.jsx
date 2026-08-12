import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import axios from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import {
    FaBars,
    FaTimes,
    FaHome,
    FaUsers,
    FaBullhorn,
    FaHandHoldingHeart,
    FaImages,
    FaUserTie,
    FaFileContract,
    FaChartBar,
    FaCog,
    FaUser,
    FaBell,
    FaSignOutAlt,
    FaChevronDown,
} from "react-icons/fa";

const DashboardLayout = ({ role = "user" }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const adminMenu = [
        {
            label: "Dashboard",
            icon: FaHome,
            path: "/admin/dashboard",
        },
        {
            label: "Users",
            icon: FaUsers,
            path: "/admin/users",
        },
        {
            label: "Campaigns",
            icon: FaBullhorn,
            path: "/admin/campaigns",
        },
        {
            label: "Donations",
            icon: FaHandHoldingHeart,
            path: "/admin/donations",
        },
        {
            label: "Gallery",
            icon: FaImages,
            path: "/admin/gallery",
        },
        {
            label: "Our Videos",
            icon: FaUserTie,
            path: "/admin/videos",
        },
        {
            label: "Legal Documents",
            icon: FaFileContract,
            path: "/admin/legal-documents",
        },
    ];

    const userMenu = [
        {
            label: "Dashboard",
            icon: FaHome,
            path: "/user/dashboard",
        },
        {
            label: "My Profile",
            icon: FaUser,
            path: "/user/profile",
        },
        {
            label: "My Donations",
            icon: FaHandHoldingHeart,
            path: "/user/donations",
        },
        {
            label: "My Campaigns",
            icon: FaBullhorn,
            path: "/user/campaigns",
        },
        {
            label: "Donation History",
            icon: FaChartBar,
            path: "/user/donation-history",
        },
        {
            label: "Notifications",
            icon: FaBell,
            path: "/user/notifications",
        },
        {
            label: "Settings",
            icon: FaCog,
            path: "/user/settings",
        },
    ];

    const menuItems = role === "admin" ? adminMenu : userMenu;

    const { accessToken, clearAuth, user, isAuthenticated } = useAuth();

    useEffect(() => {
        const isAdminRoute = role === "admin";
        const requiredRole = isAdminRoute ? "admin" : "user";

        if (!isAuthenticated || user?.role !== requiredRole) {
            navigate("/auth/sign-in", { replace: true });
        }
    }, [isAuthenticated, user, role, navigate]);

    const handleNavigation = (path) => {
        navigate(path);
        setSidebarOpen(false);
    };

    const handleLogout = async () => {
        try {
            const signOutPath =
                user?.role === "admin" ? "/admin/sign-out" : "/sign-out";

            await axios.post(
                signOutPath,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            clearAuth();
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/");
        }
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ================= SIDEBAR ================= */}
            <aside
                className={`
    fixed top-0 left-0 z-50
    flex h-screen w-72 flex-col
    bg-[var(--color-nav-dark)]
    text-[var(--color-white)]
    shadow-2xl
    transition-transform duration-300
    lg:translate-x-0
    ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
  `}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div
                        className="cursor-pointer"
                        onClick={() => handleNavigation(
                            role === "admin"
                                ? "/admin/dashboard"
                                : "/user/dashboard"
                        )}
                    >
                        <h1 className="text-xl font-black tracking-wide">
                            SANATANLOK
                        </h1>

                        <p className="text-xs tracking-wider text-white/60">
                            KALYAN FOUNDATION
                        </p>
                    </div>

                    {/* Mobile Close */}
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-6 flex-1 overflow-y-auto px-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
                        Menu
                    </p>

                    <div className="space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);

                            return (
                                <button
                                    key={item.path}
                                    onClick={() => handleNavigation(item.path)}
                                    className={`
                    group flex w-full items-center gap-3
                    rounded-xl px-4 py-3 cursor-pointer
                    text-left text-sm font-medium
                    transition-all duration-200
                    ${active
                                            ? "bg-[#f26c0c] text-white shadow-lg shadow-orange-900/20"
                                            : "text-white/70 hover:bg-white/10 hover:text-white"
                                        }
                  `}
                                >
                                    <Icon
                                        className={`
                      text-base transition-transform
                      group-hover:scale-110
                      ${active
                                                ? "text-white"
                                                : "text-white/50"
                                            }
                    `}
                                    />

                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Logout */}
                <div className="border-t border-white/10 p-4">
                    <button
                        onClick={handleLogout}
                        className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
                    >
                        <FaSignOutAlt className="transition-transform group-hover:translate-x-1" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* ================= MAIN AREA ================= */}
            <div className="lg:ml-72">
                {/* ================= HEADER ================= */}
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6 lg:px-8">
                    {/* Left */}
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu */}
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
                        >
                            <FaBars />
                        </button>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                {role === "admin"
                                    ? "Administration"
                                    : "Member Area"}
                            </p>

                            <h2 className="text-lg font-bold text-slate-800">
                                Dashboard
                            </h2>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-3">
                        {/* Notification */}
                        <button
                            onClick={() =>
                                navigate(
                                    role === "admin"
                                        ? "/admin/notifications"
                                        : "/user/notifications"
                                )
                            }
                            className="relative rounded-xl border border-slate-200 bg-white p-3 text-slate-500 transition hover:bg-slate-50 hover:text-[#f26c0c]"
                        >
                            <FaBell />

                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#f26c0c]" />
                        </button>

                        {/* Profile */}
                        <div className="relative">
                            <button
                                onClick={() =>
                                    setProfileOpen(!profileOpen)
                                }
                                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 transition hover:bg-slate-50"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c4b2f] text-sm font-bold text-white">
                                    {role === "admin" ? "A" : "U"}
                                </div>

                                <div className="hidden text-left sm:block">
                                    <p className="text-sm font-semibold capitalize text-slate-800">
                                        {role}
                                    </p>

                                    <p className="text-xs text-slate-400">
                                        {role === "admin"
                                            ? "Administrator"
                                            : "Member"}
                                    </p>
                                </div>

                                <FaChevronDown
                                    className={`hidden text-xs text-slate-400 transition-transform sm:block ${profileOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {/* Profile Dropdown */}
                            {profileOpen && (
                                <div className="absolute right-0 top-14 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                                    <button
                                        onClick={() => {
                                            setProfileOpen(false);

                                            navigate(
                                                role === "admin"
                                                    ? "/admin/profile"
                                                    : "/user/profile"
                                            );
                                        }}
                                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
                                    >
                                        <FaUser />
                                        My Profile
                                    </button>

                                    <button
                                        onClick={() => {
                                            setProfileOpen(false);

                                            navigate(
                                                role === "admin"
                                                    ? "/admin/settings"
                                                    : "/user/settings"
                                            );
                                        }}
                                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
                                    >
                                        <FaCog />
                                        Settings
                                    </button>

                                    <div className="my-1 border-t border-slate-100" />

                                    <button
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50"
                                    >
                                        <FaSignOutAlt />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* ================= CONTENT ================= */}
                <main className="min-h-[calc(100vh-5rem)] p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;