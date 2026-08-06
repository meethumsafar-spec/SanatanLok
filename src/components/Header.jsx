import { useState } from "react";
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
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#f26c0c] text-white">
        <div className="max-w-[1320px] mx-auto px-5 h-12 flex items-center justify-between">
          {/* Left */}
          <div className="hidden lg:flex items-center gap-5 text-[15px] font-medium">
            <span className="font-semibold">Contact Us :</span>

            <Link
              to="tel:+919811743212"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Vijay Pandita: +91 98117 43212
            </Link>

            <span>|</span>

            <Link
              to="tel:+919555893777"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Pradeep Negi: +91 95558 93777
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
      <div className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 py-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img src={Logo} alt="Logo" className="w-80 h-20 object-contain" />
          </div>

          {/* Button */}
          <Link to="/auth/sign-up" className="hidden lg:block bg-[#f26c0c] hover:bg-[#de6206] text-white px-8 py-4 rounded font-semibold text-lg transition">
            Become A Member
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
      <nav className="bg-[#122b50] text-white">
        <div className="max-w-[1320px] mx-auto px-5">
          <ul className="hidden lg:flex items-center justify-center h-14">
            {navItems.map((item, index) => (
              <li
                key={index}
                className={`group relative h-14 flex items-center ${item.active ? "text-[#ff7a00]" : ""
                  }`}
              >
                {item.link ? (
                  <Link
                    to={item.link}
                    className="px-6 h-14 flex items-center font-semibold text-[12px] hover:text-[#ff7a00] transition"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="px-6 h-14 flex items-center font-semibold text-[12px] cursor-pointer hover:text-[#ff7a00] transition">
                    {item.label}
                    {item.children && (
                      <FaChevronDown className="ml-2 text-[11px]" />
                    )}
                  </span>
                )}

                {/* Dropdown */}
                {item.children && (
                  <ul className="absolute left-0 top-full w-60 bg-white text-gray-700 rounded-b-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    {item.children.map((child, i) => (
                      <li key={i}>
                        <Link
                          to={child.link || "#"}
                          className="block px-5 py-3 border-b last:border-none hover:bg-orange-500 hover:text-white transition"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          {mobileMenu && (
            <div className="lg:hidden py-4 bg-[#122b50]">
              {navItems.map((item, index) => (
                <div key={index} className="border-b border-gray-700">
                  {item.link ? (
                    <Link
                      to={item.link}
                      onClick={() => setMobileMenu(false)}
                      className="block px-4 py-3 text-white hover:text-orange-400"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <div className="px-4 py-3 text-white font-medium">
                        {item.label}
                      </div>

                      {item.children?.map((child, i) => (
                        <Link
                          key={i}
                          to={child.link || "#"}
                          onClick={() => setMobileMenu(false)}
                          className="block pl-8 py-2 text-gray-300 hover:text-orange-400"
                        >
                          • {child.label}
                        </Link>
                      ))}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;