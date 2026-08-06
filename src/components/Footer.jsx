import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import Logo from "../assets/logo/SANATAN LOGO 1.png";

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-white">
      {/* CTA Section */}
      <div className="bg-[#F26C0C]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-3">
              Together We Can Make a Difference
            </h2>

            <p className="max-w-3xl text-white/90 leading-7">
              Join Hindu Samman Foundation in building a stronger society
              through education, healthcare, cultural preservation, and
              humanitarian service. Every contribution creates lasting impact.
            </p>
          </div>

          <button className="flex items-center gap-3 bg-[#122B50] hover:bg-[#0c2140] px-8 py-4 rounded-full font-semibold transition">
            <FaHeart />
            Become A Member
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <img src={Logo} alt="logo" className="w-60 h-16" />
          </div>

          <p className="text-gray-400 leading-8">
            Hindu Samman Foundation is committed to promoting unity,
            self-respect, education, healthcare, and preserving the timeless
            values of Sanatan Dharma for future generations.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[#F26C0C]">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-300">
            {[
              "Home",
              "About Us",
              "Our Programs",
              "Campaigns",
              "Contact Us",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-[#F26C0C] cursor-pointer transition"
              >
                ➜ {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[#F26C0C]">
            Our Programs
          </h3>

          <ul className="space-y-4 text-gray-300">
            {[
              "Education",
              "Healthcare",
              "Women Empowerment",
              "Gau Seva",
              "Disaster Relief",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-[#F26C0C] cursor-pointer transition"
              >
                ➜ {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-bold mb-6 relative inline-block after:absolute after:left-0 after:-bottom-2 after:w-14 after:h-[3px] after:bg-[#F26C0C]">
            Contact Us
          </h3>

          <div className="space-y-6 text-gray-300">
            <div className="flex gap-4">
              <FaMapMarkerAlt
                size={18}
                className="text-[#F26C0C] mt-1"
              />
              <p>
                80, Second Floor, Pocket-6,
                <br />
                Sector-21, Rohini,
                <br />
                New Delhi - 110086
              </p>
            </div>

            <div className="flex gap-4">
              <FaPhoneAlt className="text-[#F26C0C] mt-1" />
              <div>
                <p>+91 98117 43212</p>
                <p>+91 95558 93777</p>
              </div>
            </div>

            <div className="flex gap-4">
              <FaEnvelope className="text-[#F26C0C] mt-1" />
              <p>hindusammanfoundation@gmail.com</p>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-3">
              {[
                <FaFacebookF />,
                <BsTwitterX />,
                <FaInstagram />,
                <FaYoutube />,
                <FaTelegramPlane />,
              ].map((icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-[#122B50] hover:bg-[#F26C0C] transition flex items-center justify-center cursor-pointer"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} Hindu Samman Foundation. All Rights
            Reserved.
          </p>

          <div className="flex gap-8">
            <a
              href="#"
              className="hover:text-[#F26C0C] transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-[#F26C0C] transition"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;