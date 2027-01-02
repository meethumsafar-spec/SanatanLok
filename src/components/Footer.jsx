import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaHeart,
  FaLinkedin,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import Logo from "../assets/logo/footer-logo.png";
// import Logo from "../assets/logo/sanatanlok-logo-dark.png";
import BottomFooter from "../assets/bottom-footer.jpeg";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const socialLinks = [
  {
    icon: FaFacebookF,
    link: "https://www.facebook.com/share/19K7GfK2R9/"
  },
  {
    icon: BsTwitterX,
    link: "https://x.com/sanatanlok_"
  },
  {
    icon: FaInstagram,
    link: "https://www.instagram.com/sanatanlokkalyanfoundation?stkn=MTJvdmJ3Zjd3c3U0bA=="
  },
  {
    icon: FaLinkedin,
    link: "https://www.linkedin.com/company/sanatanlok-kalyan-foundation/"
  },
  {
    icon: FaYoutube,
    link: "https://www.youtube.com/@SANATANLOKKALYANFOUNDATION"
  },
];

const Footer = () => {
  const { isAuthenticated, user } = useAuth();
  return (
    <footer className="bg-[var(--color-dark)] text-white">
      {/* ================= CTA SECTION ================= */}
      <section className="bg-[var(--color-primary)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-6 sm:py-8 lg:flex-row lg:px-8">

          {/* Content */}
          <div className="max-w-3xl text-center lg:text-left">

            <h2 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
              Together We Can Make a Difference
            </h2>

            <p className="mt-1.5 max-w-[32rem] text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
              Join SanatanLok Foundation in building a stronger society through
              education, healthcare, cultural preservation, and humanitarian service.
            </p>

          </div>

          {/* CTA Button */}
          {
            isAuthenticated ? null : (
              <Link
                to="/auth/sign-up"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <FaHeart className="text-xs" />
                <span>Become a Member</span>
              </Link>
            )
          }

        </div>
      </section>

      {/* Main Footer */}
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url(${BottomFooter})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">

          {/* About */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <img src={Logo} alt="logo" className="w-60 h-18" />
            </div>

            <p className="text-gray-400 leading-8">
              ShanatanLok Kalyan Foundation is committed to promoting unity,
              self-respect, education, healthcare, and preserving the timeless
              values of Sanatan Dharma for future generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[var(--color-primary)]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300">
              {[{
                label: "Home",
                path: "/"
              }, {
                label: "About Us",
                path: "/about"
              }, {
                label: "Our Programs",
                path: "/programs/education"
              }, {
                label: "Campaigns",
                path: "/campaigns"
              }, {
                label: "Contact Us",
                path: "/contact-us"
              }].map((item) => (
                <li key={item.path} className="hover:text-[var(--color-primary)] cursor-pointer transition">➜ <Link to={item.path}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[var(--color-primary)]">Our Programs</h3>

            <ul className="space-y-4 text-gray-300">
              {["Education", "Healthcare", "Women Empowerment", "Gau Seva"].map((item) => (
                <li key={item} className="hover:text-[var(--color-primary)] cursor-pointer transition">➜ <Link to={`/programs/${item.toLowerCase().replace(/\s+/g, '-')}`}>{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[var(--color-primary)]">Contact Us</h3>

            <div className="space-y-6 text-gray-300">

              <div className="flex gap-4">
                <FaMapMarkerAlt
                  size={18}
                  className="mt-1 shrink-0 text-[var(--color-primary)]"
                />

                <p>
                  05th-OC526, Plot No. GH-1,
                  <br />
                  Gaur City Center, Sector-4,
                  <br />
                  Gautam Buddha Nagar,
                  <br />
                  Uttar Pradesh, India - 201318
                </p>
              </div>

              <div className="space-y-1">
                <a
                  href="tel:+919205021002"
                  className="flex items-center gap-3 text-sm leading-6 text-white-600 transition hover:text-[var(--color-primary)]"
                >
                  <FaPhoneAlt className="shrink-0 text-[var(--color-primary)]" />
                  +91 92050 21002
                </a>
                <a
                  href="tel:+918755951520"
                  className="flex items-center gap-3 text-sm leading-6 text-white-600 transition hover:text-[var(--color-primary)]"
                >
                  <FaPhoneAlt className="shrink-0 text-[var(--color-primary)]" />
                  +91 87559 51520
                </a>
              </div>

              <div className="flex min-w-0 gap-4">
                <FaEnvelope className="mt-1 shrink-0 text-[var(--color-primary)]" />

                <p className="min-w-0 break-words text-sm leading-6 text-white-600">
                  help@sanatanlokkalyanfoundation.org
                </p>
              </div>

              {/* Social */}
              <div className="flex gap-3 pt-3">
                {socialLinks.map((link, i) => (
                  <a key={i} href={link.link} target="_blank" rel="noopener noreferrer">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-nav)] hover:bg-[var(--color-primary)] transition flex items-center justify-center cursor-pointer">{<link.icon />}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} SanatanLok Kalyan Foundation. All Rights Reserved.</p>

          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-[var(--color-primary)] transition">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-[var(--color-primary)] transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
