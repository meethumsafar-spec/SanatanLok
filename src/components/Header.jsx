import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaPhoneAlt,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

// import Logo from "../assets/logo/SANATAN LOGO 1.png";
import Logo from "../assets/logo/dark-logo.png";
import navItems from "../utils/Menu";
import { Link, useLocation } from "react-router-dom";
import HeaderInfoSlider from "./HeaderInfoSlider";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const {isAuthenticated, accessToken, user} = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showMenu, setShowMenu] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowMenu(false);
      } else {
        setShowMenu(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isActiveLink = (link) => {
    if (!link) return false;
    if (link === "/") return pathname === "/";
    return pathname === link || pathname.startsWith(`${link}/`);
  };

  const isActiveItem = (item) => {
    if (item.link) return isActiveLink(item.link);
    if (item.children) {
      return item.children.some((child) => isActiveLink(child.link));
    }
    return false;
  };

  return (
    <>
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-[var(--color-primary)] text-white shadow-sm">
        <div className="max-w-[1320px] mx-auto px-5 h-12 flex items-center justify-between">
          {/* Left */}
          <div className="hidden lg:flex items-center gap-5 text-[15px] font-medium">
            <span className="font-semibold">Contact Us :</span>

            <Link
              to="tel:+911111143212"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Naman Pandita: +91 11111 43212
            </Link>

            <span>|</span>

            <Link
              to="tel:+911111193777"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Arun Tyagi: +91 11111 93777
            </Link>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4 ml-auto text-lg">
            <FaFacebookF className="cursor-pointer hover:scale-110 transition" />
            <BsTwitterX className="cursor-pointer hover:scale-110 transition" />
            <FaInstagram className="cursor-pointer hover:scale-110 transition" />
            <FaYoutube className="cursor-pointer hover:scale-110 transition" />
            <FaTelegramPlane className="cursor-pointer hover:scale-110 transition" />
          </div>
        </div>
      </div>

      {/* Logo Section */}
      <div className="bg-[var(--color-blue-bg)]">
        <div className="max-w-[1320px] mx-auto px-5 py-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img src={Logo} alt="Logo" className="w-80 h-20 object-contain" />
          </div>

          <HeaderInfoSlider />

          {/* Button */}
          <Link to={isAuthenticated ? `/${user?.role}/dashboard` : "/auth/sign-up"} className="hidden lg:block bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-8 py-4 rounded font-semibold text-lg transition">
            {isAuthenticated ? "Dashboard" : "Become A Member"}
          </Link>

          {/* Mobile */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden text-3xl"
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-12 z-40 bg-[var(--color-nav)] text-white transition-transform duration-300 ease-in-out"
           style={{ transform: showMenu ? "translateY(0)" : "translateY(-100%)" }}>
        <div className="max-w-[1320px] mx-auto px-5">
          <ul className="hidden lg:flex items-center justify-center h-14">
            {navItems.map((item, index) => {
              const active = isActiveItem(item);
              return (
                <li
                  key={index}
                  className={`group relative h-14 flex items-center ${active ? "text-[var(--color-primary-bright)]" : ""}`}
                >
                  {item.link ? (
                    <Link
                      to={item.link}
                      className={`px-6 h-14 flex items-center font-semibold text-[12px] transition ${active ? "text-[var(--color-primary-bright)]" : "hover:text-[var(--color-primary-bright)]"}`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className={`px-6 h-14 flex items-center font-semibold text-[12px] cursor-pointer transition ${active ? "text-[var(--color-primary-bright)]" : "hover:text-[var(--color-primary-bright)]"}`}>
                      {item.label}
                      {item.children && (
                        <FaChevronDown className="ml-2 text-[11px]" />
                      )}
                    </span>
                  )}

                  {item.children && (
                    <ul className="absolute left-0 top-full w-60 bg-white text-gray-700 rounded-b-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      {item.children.map((child, i) =>{
                        if(isAuthenticated && !child.isAuth) return
                        if(!isAuthenticated && child.isAuth) return
                        return (
                        <li key={i}>
                          <Link
                            to={child.link?.replace("{{role}}",user?.role) || "#"}
                            className="block px-5 py-3 border-b last:border-none hover:bg-[var(--color-primary)] hover:text-white transition"
                          >
                            {child.label}
                          </Link>
                        </li>
                      )})}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu */}
          {mobileMenu && (
            <div className="lg:hidden py-4 bg-[var(--color-nav)]">
              {navItems.map((item, index) => {
                const active = isActiveItem(item);
                return (
                  <div key={index} className={`border-b border-gray-700 ${active ? "bg-[rgba(255,255,255,0.08)]" : ""}`}>
                    {item.link ? (
                      <Link
                        to={item.link}
                        onClick={() => setMobileMenu(false)}
                        className={`block px-4 py-3 font-semibold ${active ? "text-[var(--color-primary-bright)]" : "text-white hover:text-[var(--color-primary-2)]"}`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <>
                        <div className={`px-4 py-3 font-medium ${active ? "text-[var(--color-primary-bright)]" : "text-white"}`}>
                          {item.label}
                        </div>

                        {item.children?.map((child, i) => {
                          const childActive = isActiveLink(child.link);
                          return (
                            <Link
                              key={i}
                              to={child.link || "#"}
                              onClick={() => setMobileMenu(false)}
                              className={`block pl-8 py-2 ${childActive ? "text-[var(--color-primary-bright)]" : "text-gray-300 hover:text-[var(--color-primary-2)]"}`}
                            >
                              • {child.label}
                            </Link>
                          );
                        })}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;