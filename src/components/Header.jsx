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
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

import Logo from "../assets/logo/sanatanlok-logo.png";
import navItems from "../utils/Menu";
import { Link, useLocation, useNavigate } from "react-router-dom";
import HeaderInfoSlider from "./HeaderInfoSlider";
import { useAuth } from "../context/AuthContext";
import axios from "../utils/axios";
import Toast from "../utils/Toast";
import { CgFeed } from "react-icons/cg";

const Header = () => {
  const {
    isAuthenticated,
    accessToken,
    user,
    clearAuth,
  } = useAuth();

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const [showMenu, setShowMenu] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  /* =====================================================
     SCROLL NAVIGATION
  ===================================================== */
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setShowMenu(true);
      } else if (currentScrollY > lastScrollY) {
        setShowMenu(false);
      } else {
        setShowMenu(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  /* =====================================================
     CLOSE MOBILE MENU WHEN ROUTE CHANGES
  ===================================================== */
  useEffect(() => {
    setMobileMenu(false);
    setOpenSubmenu(null);
  }, [pathname]);

  /* =====================================================
     LOCK BODY SCROLL WHEN MOBILE MENU IS OPEN
  ===================================================== */
  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  /* =====================================================
     ACTIVE LINK
  ===================================================== */
  const isActiveLink = (link) => {
    if (!link || link === "#") {
      return false;
    }

    if (link === "/") {
      return pathname === "/";
    }

    return (
      pathname === link ||
      pathname.startsWith(`${link}/`)
    );
  };

  /* =====================================================
     GET CHILD LINK
  ===================================================== */
  const getChildLink = (child) => {
    if (!child?.link) {
      return "#";
    }

    return child.link.replace(
      "{{role}}",
      user?.role?.toString()?.toLowerCase() || ""
    );
  };

  /* =====================================================
     GET VISIBLE CHILDREN
  ===================================================== */
  const getVisibleChildren = (item) => {
    if (!item?.children) {
      return [];
    }

    return item.children.filter((child) => {
      /* Authentication filtering */
      if (
        child.isAuth !== undefined &&
        child.isAuth !== null
      ) {
        if (
          child.isAuth === true &&
          !isAuthenticated
        ) {
          return false;
        }

        if (
          child.isAuth === false &&
          isAuthenticated
        ) {
          return false;
        }
      }

      /* Role filtering */
      if (
        Array.isArray(child.roles) &&
        child.roles.length > 0
      ) {
        const currentRole =
          user?.role?.toString()?.toLowerCase();

        if (!currentRole) {
          return false;
        }

        const allowedRoles = child.roles.map((role) =>
          role?.toString()?.toLowerCase()
        );

        if (!allowedRoles.includes(currentRole)) {
          return false;
        }
      }

      return true;
    });
  };

  /* =====================================================
     ACTIVE NAV ITEM
  ===================================================== */
  const isActiveItem = (item) => {
    if (item?.link) {
      return isActiveLink(item.link);
    }

    if (item?.children) {
      return item.children.some((child) => {
        const link = getChildLink(child);

        return isActiveLink(link);
      });
    }

    return false;
  };

  /* =====================================================
     TOGGLE SUBMENU
  ===================================================== */
  const toggleSubmenu = (index) => {
    setOpenSubmenu((previous) =>
      previous === index ? null : index
    );
  };

  /* =====================================================
     CLOSE MOBILE MENU
  ===================================================== */
  const closeMobileMenu = () => {
    setMobileMenu(false);
    setOpenSubmenu(null);
  };

  /* =====================================================
     TOGGLE MOBILE MENU
  ===================================================== */
  const toggleMobileMenu = () => {
    setMobileMenu((previous) => {
      const nextState = !previous;

      if (!nextState) {
        setOpenSubmenu(null);
      }

      return nextState;
    });
  };

  /* =====================================================
     LOGOUT
  ===================================================== */
  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    try {
      setIsLoggingOut(true);

      const currentRole =
        user?.role?.toString()?.toLowerCase();

      const isAdmin = currentRole === "admin";

      /*
       * Admin:
       * POST /admin/sign-out
       *
       * User:
       * POST /sign-out
       */
      const endpoint = isAdmin
        ? "/admin/sign-out"
        : "/user/sign-out";

      /*
       * Call logout API only when token exists.
       */
      if (accessToken) {
        await axios.post(
          endpoint,
          {},
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
      }
    } catch (error) {
      console.error(
        "Logout API error:",
        error
      );
    } finally {
      /*
       * Always clear frontend authentication,
       * even if the API request fails.
       */
      Toast.success("Logout successfully.");
      clearAuth();

      closeMobileMenu();

      setIsLoggingOut(false);

      navigate("/");
    }
  };

  /* =====================================================
     HANDLE CHILD ACTION
  ===================================================== */
  const handleChildAction = (child) => {
    if (child?.action === "logout") {
      handleLogout();
    }
  };

  /* =====================================================
     SOCIAL LINKS
  ===================================================== */
  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      url: "https://www.facebook.com/share/19K7GfK2R9/",
    },
    {
      name: "X",
      icon: BsTwitterX,
      url: "https://x.com/sanatanlok_",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/sanatanlokkalyanfoundation?stkn=MTJvdmJ3Zjd3c3U0bA==",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/company/sanatanlok-kalyan-foundation/",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      url: "https://www.youtube.com/@SANATANLOKKALYANFOUNDATION",
    },
  ];

  return (
    <>
      {/* =====================================================
          TOP BAR
      ===================================================== */}
      <div className="sticky top-0 z-50 w-full bg-[var(--color-primary)] text-white">
        <div
          className="
            mx-auto
            flex
            min-h-12
            w-full
            max-w-[1320px]
            flex-col
            items-start
            justify-center
            gap-2
            px-4
            py-2
            sm:px-5
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:gap-4
            sm:py-0
          "
        >
          {/* Contact Information */}
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-6">

            {/* Support Email — hidden on mobile */}
            <a
              href="mailto:support@sanatanlokkalyanfoundation.org"
              className="hidden items-center gap-2 text-sm font-medium transition hover:text-[var(--color-primary-bright)] sm:flex"
            >
              <FaEnvelope className="text-xs" />
              <span>support@sanatanlokkalyanfoundation.org</span>
            </a>

            {/* Donation Email — hidden on mobile */}
            <a
              href="mailto:donate@sanatanlokkalyanfoundation.org"
              className="hidden items-center gap-2 text-sm font-medium transition hover:text-[var(--color-primary-bright)] md:flex"
            >
              <FaEnvelope className="text-xs" />
              <span>donate@sanatanlokkalyanfoundation.org</span>
            </a>

            {/* Phone — visible on mobile & desktop */}
            <a
              href="tel:+919205021002"
              className="flex items-center gap-2 whitespace-nowrap text-xs font-medium transition hover:text-[var(--color-primary-bright)] sm:text-sm"
            >
              <FaPhoneAlt className="shrink-0 text-xs" />
              <span>+91 92050 21002</span>
            </a>
            <a
              href="tel:+918755951520"
              className="flex items-center gap-2 whitespace-nowrap text-xs font-medium transition hover:text-[var(--color-primary-bright)] sm:text-sm"
            >
              <FaPhoneAlt className="shrink-0 text-xs" />
              <span>+91 87559 51520</span>
            </a>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/15
                    bg-white/5
                    text-white
                    transition
                    duration-300
                    hover:bg-white/15
                    hover:text-[var(--color-primary-bright)]
                  "
                >
                  <Icon className="text-xs" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================
          LOGO / HEADER SECTION
      ===================================================== */}
      <div className="relative z-50 w-full bg-[var(--color-blue-bg)]">
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-[1320px]
            items-center
            justify-between
            gap-3
            px-4
            py-4
            sm:gap-5
            sm:px-5
            sm:py-5
            lg:py-6
          "
        >
          {/* =================================================
              LOGO
          ================================================= */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="shrink-0"
          >
            <img
              src={Logo}
              alt="SanatanLok Kalyan Foundation"
              className="
                h-14
                w-auto
                max-w-[190px]
                object-contain
                sm:h-16
                sm:max-w-[230px]
                lg:h-20
                lg:w-80
              "
            />
          </Link>

          {/* =================================================
              HEADER INFORMATION
          ================================================= */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <HeaderInfoSlider />
          </div>

          {/* =================================================
              DESKTOP DONATE BUTTON
          ================================================= */}
          <Link
            to="/donation"
            className="
              hidden
              shrink-0
              rounded-lg
              bg-[var(--color-primary-bright)]
              px-6
              py-3
              text-sm
              font-bold
              text-white
              shadow-md
              transition
              duration-300
              hover:scale-[1.02]
              hover:opacity-90
              lg:block
            "
          >
            Donate Now
          </Link>

          {/* =================================================
              MOBILE ACTIONS
              Logo → Donate → Hamburger
          ================================================= */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Donate Button */}
            <Link
              to="/donation"
              onClick={closeMobileMenu}
              aria-label="Donate Now"
              className="
                flex
                h-10
                items-center
                justify-center
                rounded-lg
                bg-[var(--color-primary-bright)]
                px-3.5
                text-xs
                font-bold
                text-white
                shadow-md
                transition
                duration-300
                active:scale-95
                sm:h-11
                sm:px-4
                sm:text-sm
              "
            >
              Donate
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Open mobile menu"
              aria-expanded={mobileMenu}
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-lg
                bg-[var(--color-primary)]
                text-white
                transition
                duration-300
                active:scale-95
                sm:h-11
                sm:w-11
              "
            >
              <FaBars className="text-lg sm:text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          DESKTOP NAVIGATION
      ===================================================== */}
      <div
        className={`
          sticky
          top-12
          z-40
          hidden
          w-full
          bg-[var(--color-nav)]
          shadow-md
          transition-transform
          duration-300
          lg:block
          ${
            showMenu
              ? "translate-y-0"
              : "-translate-y-full"
          }
        `}
      >
        <div className="mx-auto w-full max-w-[1320px] px-5">
          <ul className="flex h-14 items-center justify-center gap-1">
            {navItems.map((item, index) => {
              const visibleChildren =
                getVisibleChildren(item);

              const hasChildren =
                visibleChildren.length > 0;

              const active =
                isActiveItem(item);

              return (
                <li
                  key={item.label || index}
                  className="group relative h-full"
                >
                  {hasChildren ? (
                    <>
                      {/* Desktop Parent */}
                      <button
                        type="button"
                        className={`
                          flex
                          h-full
                          items-center
                          gap-2
                          px-4
                          text-sm
                          font-semibold
                          transition
                          duration-300
                          ${
                            active
                              ? "text-[var(--color-primary-bright)]"
                              : "text-white hover:text-[var(--color-primary-bright)]"
                          }
                        `}
                      >
                        <span>
                          {item.label}
                        </span>

                        <FaChevronDown
                          className="
                            text-[10px]
                            transition-transform
                            duration-300
                            group-hover:rotate-180
                          "
                        />
                      </button>

                      {/* Desktop Dropdown */}
                      <div
                        className="
                          invisible
                          absolute
                          left-0
                          top-full
                          w-60
                          translate-y-2
                          overflow-hidden
                          rounded-b-lg
                          bg-white
                          opacity-0
                          shadow-xl
                          transition-all
                          duration-300
                          group-hover:visible
                          group-hover:translate-y-0
                          group-hover:opacity-100
                        "
                      >
                        <ul className="py-2">
                          {visibleChildren.map(
                            (
                              child,
                              childIndex
                            ) => {
                              const childLink =
                                getChildLink(
                                  child
                                );

                              const childActive =
                                isActiveLink(
                                  childLink
                                );

                              return (
                                <li
                                  key={
                                    child.label ||
                                    childIndex
                                  }
                                >
                                  {child.action ===
                                  "logout" ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleChildAction(
                                          child
                                        )
                                      }
                                      disabled={
                                        isLoggingOut
                                      }
                                      className="
                                        block
                                        w-full
                                        px-5
                                        py-3
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-700
                                        transition
                                        duration-200
                                        hover:bg-[var(--color-blue-bg)]
                                        hover:text-[var(--color-primary)]
                                        disabled:cursor-not-allowed
                                        disabled:opacity-50
                                      "
                                    >
                                      {isLoggingOut
                                        ? "Logging out..."
                                        : child.label}
                                    </button>
                                  ) : (
                                    <Link
                                      to={childLink}
                                      className={`
                                        block
                                        px-5
                                        py-3
                                        text-sm
                                        font-medium
                                        transition
                                        duration-200
                                        ${
                                          childActive
                                            ? "bg-[var(--color-blue-bg)] text-[var(--color-primary)]"
                                            : "text-gray-700 hover:bg-[var(--color-blue-bg)] hover:text-[var(--color-primary)]"
                                        }
                                      `}
                                    >
                                      {child.label}
                                    </Link>
                                  )}
                                </li>
                              );
                            }
                          )}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.link || "#"}
                      className={`
                        flex
                        h-full
                        items-center
                        px-4
                        text-sm
                        font-semibold
                        transition
                        duration-300
                        ${
                          active
                            ? "text-[var(--color-primary-bright)]"
                            : "text-white hover:text-[var(--color-primary-bright)]"
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* =====================================================
          MOBILE FULL SCREEN MENU
      ===================================================== */}
      <div
        className={`
          fixed
          inset-0
          z-[100]
          h-[100dvh]
          w-full
          bg-[var(--color-nav)]
          transition-all
          duration-500
          ease-in-out
          lg:hidden
          ${
            mobileMenu
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none -translate-y-3 opacity-0"
          }
        `}
      >
        <div
          className="
            relative
            h-[100dvh]
            w-full
            overflow-y-auto
            overscroll-contain
            bg-[var(--color-nav)]
          "
        >
          {/* =================================================
              MOBILE MENU HEADER
          ================================================= */}
          <div
            className="
              sticky
              top-0
              z-20
              flex
              w-full
              items-center
              justify-between
              border-b
              border-white/10
              bg-[var(--color-nav)]
              px-5
              py-4
            "
          >
            {/* Mobile Menu Logo */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center"
            >
              <img
                src={Logo}
                alt="SanatanLok Kalyan Foundation"
                className="
                  h-14
                  w-auto
                  max-w-[220px]
                  object-contain
                "
              />
            </Link>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                bg-white/5
                text-white
                transition
                duration-300
                hover:bg-white/10
                active:scale-95
              "
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* =================================================
              MOBILE NAVIGATION
          ================================================= */}
          <nav className="w-full px-5 py-5 pb-10">
            <ul className="flex flex-col">
              {navItems.map((item, index) => {
                const visibleChildren =
                  getVisibleChildren(item);

                const hasChildren =
                  visibleChildren.length > 0;

                const active =
                  isActiveItem(item);

                return (
                  <li
                    key={
                      item.label || index
                    }
                    className="
                      border-b
                      border-white/10
                      last:border-b-0
                    "
                  >
                    {hasChildren ? (
                      <>
                        {/* Mobile Parent */}
                        <button
                          type="button"
                          onClick={() =>
                            toggleSubmenu(
                              index
                            )
                          }
                          className={`
                            flex
                            w-full
                            items-center
                            justify-between
                            py-4
                            text-left
                            text-base
                            font-semibold
                            transition
                            duration-300
                            ${
                              active
                                ? "text-[var(--color-primary-bright)]"
                                : "text-white"
                            }
                          `}
                        >
                          <span>
                            {item.label}
                          </span>

                          <FaChevronDown
                            className={`
                              text-sm
                              transition-transform
                              duration-300
                              ${
                                openSubmenu ===
                                index
                                  ? "rotate-180"
                                  : "rotate-0"
                              }
                            `}
                          />
                        </button>

                        {/* Mobile Submenu */}
                        <div
                          className={`
                            overflow-hidden
                            transition-all
                            duration-300
                            ${
                              openSubmenu ===
                              index
                                ? "max-h-[500px] opacity-100"
                                : "max-h-0 opacity-0"
                            }
                          `}
                        >
                          <ul
                            className="
                              ml-3
                              border-l
                              border-white/15
                              pl-4
                              pb-3
                            "
                          >
                            {visibleChildren.map(
                              (
                                child,
                                childIndex
                              ) => {
                                const childLink =
                                  getChildLink(
                                    child
                                  );

                                const childActive =
                                  isActiveLink(
                                    childLink
                                  );

                                return (
                                  <li
                                    key={
                                      child.label ||
                                      childIndex
                                    }
                                  >
                                    {child.action ===
                                    "logout" ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleChildAction(
                                            child
                                          )
                                        }
                                        disabled={
                                          isLoggingOut
                                        }
                                        className="
                                          block
                                          w-full
                                          py-3
                                          text-left
                                          text-sm
                                          font-medium
                                          text-white/80
                                          transition
                                          duration-300
                                          hover:text-white
                                          disabled:cursor-not-allowed
                                          disabled:opacity-50
                                        "
                                      >
                                        {isLoggingOut
                                          ? "Logging out..."
                                          : child.label}
                                      </button>
                                    ) : (
                                      <Link
                                        to={childLink}
                                        onClick={
                                          closeMobileMenu
                                        }
                                        className={`
                                          block
                                          py-3
                                          text-sm
                                          font-medium
                                          transition
                                          duration-300
                                          ${
                                            childActive
                                              ? "text-[var(--color-primary-bright)]"
                                              : "text-white/80 hover:text-white"
                                          }
                                        `}
                                      >
                                        {
                                          child.label
                                        }
                                      </Link>
                                    )}
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        </div>
                      </>
                    ) : (
                      /* Mobile Normal Link */
                      <Link
                        to={
                          item.link || "#"
                        }
                        onClick={
                          closeMobileMenu
                        }
                        className={`
                          flex
                          w-full
                          items-center
                          py-4
                          text-base
                          font-semibold
                          transition
                          duration-300
                          ${
                            active
                              ? "text-[var(--color-primary-bright)]"
                              : "text-white"
                          }
                        `}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* =================================================
                MOBILE DONATE BUTTON
            ================================================= */}
            <Link
              to="/donation"
              onClick={closeMobileMenu}
              className="
                mt-6
                flex
                w-full
                items-center
                justify-center
                rounded-lg
                bg-[var(--color-primary-bright)]
                px-5
                py-3.5
                text-sm
                font-bold
                text-white
                shadow-lg
                transition
                duration-300
                hover:opacity-90
                active:scale-[0.98]
              "
            >
              Donate Now
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
