import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  FaGraduationCap,
  FaBriefcase,
  FaHeartbeat,
  FaBalanceScale,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
  FaHandsHelping,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function WomenEmpowerment() {
  const navigate = useNavigate();
  const focusAreas = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      description:
        "Promoting girls' education, scholarships and learning opportunities for a brighter future.",
    },
    {
      icon: <FaBriefcase />,
      title: "Skill Development",
      description:
        "Providing vocational training and practical skills to help women achieve financial independence.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Health & Wellness",
      description:
        "Creating awareness about women's health and providing access to essential healthcare services.",
    },
    {
      icon: <FaBalanceScale />,
      title: "Legal Awareness",
      description:
        "Helping women understand their rights and providing awareness about legal support.",
    },
    {
      icon: <FaUsers />,
      title: "Leadership",
      description:
        "Encouraging women to take leadership roles and become positive change makers.",
    },
  ];

  const impactStats = [
    {
      number: "500+",
      title: "Women Empowered",
    },
    {
      number: "100+",
      title: "Training Programs",
    },
    {
      number: "50+",
      title: "Health Camps",
    },
    {
      number: "300+",
      title: "Women Reached",
    },
  ];

  const helpPoints = [
    "Support women's education programs",
    "Volunteer your time and professional skills",
    "Support vocational training programs",
    "Spread awareness in your community",
    "Sponsor a woman through skill development",
  ];

  return (
    <>
      <Header />

      <main className="bg-[var(--color-blue-bg)]">
        {/* =========================
            SECTION 1 - HERO
        ========================== */}
        <section className="bg-[#f7faf9] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14">

            <div className="grid lg:grid-cols-2 min-h-[540px] rounded-[2rem] overflow-hidden shadow-xl">

              {/* ================= LEFT CONTENT ================= */}
              <div className="relative flex items-center bg-[#0c4b2f] px-8 py-14 md:px-12 lg:px-16">

                {/* Decorative Circle */}
                <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full border-[40px] border-white/5" />

                <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#f26c0c]/10" />

                <div className="relative z-10">

                  {/* Heading */}
                  <h1 className="text-4xl md:text-5xl lg:text-[3.6rem] font-extrabold text-white leading-[1.08] mb-6">
                    Empowered Women.
                    <span className="block text-[#ff9f43] mt-2">
                      Stronger Communities.
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-white/70 text-base md:text-lg leading-7 max-w-lg mb-8">
                    Creating opportunities for women through education, skills,
                    healthcare and leadership — helping them build confidence,
                    independence and a brighter future.
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3">

                    <Link to="/donation" className="group bg-[#f26c0c] hover:bg-[#ff7a00] text-white px-6 py-3.5 rounded-xl font-bold flex items-center gap-3 transition-all duration-300 hover:-translate-y-1">
                      Support Our Mission

                      <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>

                  </div>

                  {/* Small Stats */}
                  <div className="flex items-center gap-7 mt-10 pt-7 border-t border-white/10">

                    <div>
                      <p className="text-2xl font-bold text-white">
                        500+
                      </p>
                      <p className="text-xs text-white/50 mt-1">
                        Women Empowered
                      </p>
                    </div>

                    <div className="w-px h-10 bg-white/15" />

                    <div>
                      <p className="text-2xl font-bold text-white">
                        100+
                      </p>
                      <p className="text-xs text-white/50 mt-1">
                        Training Programs
                      </p>
                    </div>

                    <div className="w-px h-10 bg-white/15" />

                    <div>
                      <p className="text-2xl font-bold text-white">
                        50+
                      </p>
                      <p className="text-xs text-white/50 mt-1">
                        Initiatives
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* ================= RIGHT IMAGE ================= */}
              <div className="relative min-h-[420px] lg:min-h-full group">

                <img
                  src="https://images.unsplash.com/photo-1660815410156-76006e5fa895?auto=format&fit=crop&w=1200&q=90"
                  alt="Women empowerment"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Floating Card */}
                <div className="absolute bottom-7 left-7 right-7 md:right-auto bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-sm">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#f26c0c] flex items-center justify-center text-white text-lg">
                      <FaUsers />
                    </div>

                    <div>
                      <p className="text-[#0c4b2f] font-bold">
                        Together We Can Make A Difference
                      </p>

                      <p className="text-gray-500 text-xs mt-1">
                        Empowering women, strengthening communities.
                      </p>
                    </div>

                  </div>

                </div>

                {/* Image Number */}
                <div className="absolute top-7 right-7 w-12 h-12 rounded-full bg-[#0c4b2f]/90 text-white flex items-center justify-center text-sm font-bold backdrop-blur-sm">
                  01
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* =========================
            SECTION 2 - ABOUT
        ========================== */}
        <section className="py-0 lg:py-8 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <div className="relative group">
                <div className="absolute -left-5 -bottom-5 w-full h-full border-4 border-[#f26c0c] rounded-3xl" />

                <img
                  src="https://images.unsplash.com/photo-1747530940259-2408830ca112?auto=format&fit=crop&w=1000&q=85"
                  alt="Women learning together"
                  className="relative z-10 w-full h-[450px] object-cover rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />

                <div className="absolute z-20 bottom-6 right-6 bg-[#0c4b2f] text-white px-6 py-4 rounded-2xl shadow-xl">
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-sm">Women Supported</p>
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="text-[#f26c0c] font-bold uppercase tracking-widest text-sm">
                  About The Initiative
                </span>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c4b2f] mt-4 mb-6">
                  Building Equal Opportunities For Every Woman
                </h2>

                <p className="text-gray-600 text-lg leading-relaxed mb-5">
                  At Sanatanlok Kalyan Foundation, we are committed to creating
                  a society where every woman has the opportunity to learn,
                  grow, lead and become financially independent.
                </p>

                <p className="text-gray-600 leading-relaxed mb-8">
                  From education and skill development to healthcare, legal
                  awareness and leadership opportunities, our programs address
                  the challenges women face and help them build a life of
                  dignity and self-reliance.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-[#f26c0c]" />
                    <span className="font-semibold text-gray-700">
                      Education Support
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-[#f26c0c]" />
                    <span className="font-semibold text-gray-700">
                      Skill Training
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-[#f26c0c]" />
                    <span className="font-semibold text-gray-700">
                      Healthcare Awareness
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-[#f26c0c]" />
                    <span className="font-semibold text-gray-700">
                      Leadership Development
                    </span>
                  </div>
                </div>

                <button onClick={() => navigate("/donation")} className="bg-[#0c4b2f] hover:bg-[#083b25] text-white px-7 py-3.5 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300">
                  Discover Our Work
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            SECTION 3 - FOCUS AREAS
        ========================== */}
        <section className="relative py-8 lg:py-8 bg-[#f7faf9] overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#0c4b2f]/5 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#f26c0c]/5 blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6">

            {/* Section Header */}
            <div className="max-w-3xl mx-auto text-center mb-16">

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0c4b2f] leading-tight mb-5">
                Creating Opportunities
                <span className="block text-[#f26c0c]">
                  That Matter
                </span>
              </h2>

              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                We work across multiple areas to help women gain knowledge,
                confidence, skills and opportunities to build a more independent
                and empowered future.
              </p>
            </div>

            {/* Focus Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

              {focusAreas.map((item, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${index === 0 || index === 3
                      ? "lg:col-span-1"
                      : ""
                    }`}
                >

                  {/* Top Image */}
                  <div className="relative h-52 overflow-hidden">

                    <img
                      src={
                        item.image ||
                        [
                          "https://images.unsplash.com/flagged/photo-1574098335395-18cf525e45d6?auto=format&fit=crop&w=900&q=85",
                          "https://images.unsplash.com/photo-1707721690544-781fe6ede937?auto=format&fit=crop&w=900&q=85",
                          "https://images.unsplash.com/photo-1708513524652-0e1694d7ebdd?auto=format&fit=crop&w=900&q=85",
                          "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=85",
                          "https://images.unsplash.com/photo-1609252509229-364936a1d1a2?auto=format&fit=crop&w=900&q=85",
                        ][index]
                      }
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c4b2f]/80 via-[#0c4b2f]/10 to-transparent" />

                    {/* Number */}
                    <div className="absolute top-5 left-5 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-[#0c4b2f] font-extrabold text-sm shadow-lg">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Icon */}
                    <div className="absolute bottom-5 left-5 w-14 h-14 rounded-2xl bg-[#f26c0c] text-white flex items-center justify-center text-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                      {item.icon}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-7">

                    <h3 className="text-2xl font-bold text-[#0c4b2f] mb-3 group-hover:text-[#f26c0c] transition-colors duration-300">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {item.description}
                    </p>

                  </div>

                  {/* Bottom Accent */}
                  <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-[#f26c0c] group-hover:w-full transition-all duration-500" />

                </div>
              ))}

            </div>

            {/* Bottom Message */}
            <div className="mt-14 bg-[#0c4b2f] rounded-[2rem] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">

              <div>
                <p className="text-[#ff9f43] text-sm font-bold uppercase tracking-wider mb-2">
                  Together We Can Make A Difference
                </p>

                <h3 className="text-2xl md:text-3xl font-bold">
                  Every woman deserves an opportunity to thrive.
                </h3>
              </div>

              <Link to="/donation" className="flex-shrink-0 bg-[#f26c0c] hover:bg-[#de6206] px-7 py-3.5 rounded-xl font-bold flex items-center gap-3 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                Support Women
                <FaArrowRight />
              </Link>

            </div>

          </div>
        </section>

        {/* =========================
            SECTION 4 - IMPACT
        ========================== */}
        <section className="relative py-6 lg:py-8 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=1800&q=85"
            alt="Women community"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#063c27]/85" />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="text-center text-white max-w-3xl mx-auto mb-14">
              <span className="text-[#ff9f43] font-bold uppercase tracking-widest text-sm">
                Our Impact
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-5">
                Creating Real Change
              </h2>

              <p className="text-white/80 text-lg">
                Every initiative is designed to create sustainable
                opportunities and help women build a better future for
                themselves and their families.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
              {impactStats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-7"
                >
                  <div className="text-4xl md:text-5xl font-extrabold text-white mb-3">
                    {stat.number}
                  </div>

                  <p className="text-white/80 font-medium">
                    {stat.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================
            SECTION 5 - HOW TO HELP
        ========================== */}
        <section className="py-6 lg:py-8 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <span className="text-[#f26c0c] font-bold uppercase tracking-widest text-sm">
                  How You Can Help
                </span>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c4b2f] mt-4 mb-6">
                  Be A Part Of Their Journey
                </h2>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Your support can empower women with knowledge, skills and
                  opportunities. Together, we can help create an equal and
                  empowered society.
                </p>

                <div className="space-y-4 mb-8">
                  {helpPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="text-[#0c4b2f] mt-1 flex-shrink-0" />

                      <span className="text-gray-700 font-medium">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                <button onClick={() => navigate("/donation")} className="bg-[#f26c0c] hover:bg-[#de6206] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <FaHandsHelping />
                  Donate Now
                  <FaArrowRight />
                </button>
              </div>

              <div className="relative group">
                <div className="absolute -right-5 -bottom-5 w-full h-full bg-[#f26c0c] rounded-3xl" />

                <img
                  src="https://images.unsplash.com/photo-1510395839401-f2ec7a07bbb5?auto=format&fit=crop&w=1100&q=85"
                  alt="Woman skill development program"
                  className="relative z-10 w-full h-[500px] object-cover rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default WomenEmpowerment;