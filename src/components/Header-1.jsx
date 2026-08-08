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

import Logo from "../assets/logo/SANATAN LOGO 1.png";
import navItems from "../utils/Menu";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[var(--color-primary)] text-white">
        <div className="max-w-[1320px] mx-auto px-5 h-12 flex items-center justify-between">
          {/* Left */}
          <div className="hidden lg:flex items-center gap-5 text-[15px] font-medium">
            <span className="font-semibold">Contact Us :</span>

            <a
              href="tel:+919811743212"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Vijay Pandita: +91 98117 43212
            </a>

            <span>|</span>

            <a
              href="tel:+919555893777"
              className="flex items-center gap-2 hover:text-gray-200 transition"
            >
              <FaPhoneAlt className="text-xs" />
              Pradeep Negi: +91 95558 93777
            </a>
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
            <img src={Logo} alt="Logo" className="w-20 h-20 object-contain" />

            <div>
              <h1 className="text-[44px] leading-none font-extrabold text-[#142c54]">
                SanatanLok Foundation
              </h1>

              <p className="mt-2 text-[#42526b] text-[18px]">
                Empowering Unity, Restoring Self Respect
              </p>
            </div>
          </div>

          {/* Button */}
          <button className="hidden lg:block bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-8 py-4 rounded font-semibold text-lg transition">
            Become A Member
          </button>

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
      <nav className="bg-[var(--color-nav)] text-white">
        <div className="max-w-[1320px] mx-auto px-5">
          <ul className="hidden lg:flex items-center justify-center h-14">
            {navItems.map((item, index) => (
              <li
                key={index}
                className={`group relative px-6 h-14 flex items-center cursor-pointer transition ${
                  item.active ? "text-[var(--color-primary-bright)]" : "hover:text-[var(--color-primary-bright)]"
                }`}
              >
                <span className="font-semibold text-[15px] flex items-center gap-2">
                  {item.label}

                  {item.children && (
                    <FaChevronDown className="text-[11px]" />
                  )}
                </span>

                {/* Dropdown */}
                {item.children && (
                  <ul className="absolute left-0 top-full w-60 bg-white text-gray-700 shadow-xl rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    {item.children.map((child, i) => (
                        <li
                        key={i}
                        className="px-5 py-3 hover:bg-[var(--color-primary)] hover:text-white cursor-pointer border-b last:border-none"
                      >
                        {child.label}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          {mobileMenu && (
            <div className="lg:hidden py-4">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="py-3 border-b border-gray-700 text-white"
                >
                  {item.label}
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