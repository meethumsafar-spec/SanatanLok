import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FaHandsHelping,
  FaBullseye,
  FaEye,
  FaHeart,
  FaLeaf,
  FaUsers,
  FaAward,
  FaGlobeAsia,
  FaArrowRight,
} from "react-icons/fa";

function About() {
  const values = [
    {
      icon: <FaHandsHelping />,
      title: "Seva",
      desc: "Serving humanity with compassion, selflessness and dedication.",
    },
    {
      icon: <FaHeart />,
      title: "Compassion",
      desc: "Standing beside every individual with love and care.",
    },
    {
      icon: <FaLeaf />,
      title: "Environment",
      desc: "Promoting cleanliness, sustainability and greener communities.",
    },
    {
      icon: <FaUsers />,
      title: "Unity",
      desc: "Connecting people through service and Sanatan values.",
    },
  ];

  const stats = [
    {
      icon: <FaUsers />,
      number: "15K+",
      title: "Volunteers",
    },
    {
      icon: <FaHandsHelping />,
      number: "250+",
      title: "Projects",
    },
    {
      icon: <FaHeart />,
      number: "50K+",
      title: "Lives Impacted",
    },
    {
      icon: <FaGlobeAsia />,
      number: "100+",
      title: "Cities Reached",
    },
  ];

  return (
    <>
      <Header />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">

          {/* Unsplash Background */}
          <div
            className="absolute inset-0 bg-cover bg-bottom"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=2000&q=90')",
            }}
          />

          {/* Green Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#063b27]/95 via-[#07552f]/75 to-[#07552f]/30" />

          {/* Subtle Green Glow */}
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#07552f]/40 blur-3xl" />

          {/* Bhagwa Glow */}
          <div className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-[#E87518]/15 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-left">

              {/* Heading */}
              <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
                Preserving{" "}
                <span className="text-[#E87518]">
                  Sanatan Values
                </span>
                <br />
                <span className="text-white">
                  Through Selfless Service
                </span>
              </h1>

              {/* Description */}
              <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
                We are committed to preserving India's spiritual heritage while
                serving society through education, healthcare, environmental
                initiatives, Gau Seva, humanitarian relief and community development.
              </p>

              {/* Bhagwa Accent */}
              <div className="mt-5 flex items-center gap-2">
                <span className="h-[3px] w-12 rounded-full bg-[#E87518]" />
                <span className="h-[3px] w-3 rounded-full bg-[#F28C28]" />
              </div>

            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-4 bg-[var(--color-blue-bg)] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[var(--color-primary)] font-bold tracking-wider">
                WHO WE ARE
              </span>

              <h2 className="text-4xl font-bold mt-3 text-[var(--color-nav)]">
                Dedicated To Social Welfare &
                <span className="text-[var(--color-primary)]">
                  {" "}
                  Sanatan Dharma
                </span>
              </h2>

              <p className="text-gray-600 mt-6 leading-8">
                Sanatanlok Kalyan Foundation is a non-profit organization
                committed to uplifting society through selfless service,
                education, cultural preservation and humanitarian activities.
                Our mission is to inspire positive change by empowering
                individuals and communities with timeless values.
              </p>

              <p className="text-gray-600 mt-5 leading-8">
                We believe that true progress is achieved when spirituality,
                compassion and social responsibility work together for the
                betterment of humanity.
              </p>

              <button className="mt-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-3">
                Learn More
                <FaArrowRight />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[var(--color-primary-3)] p-8 rounded-2xl">
                <FaBullseye className="text-5xl text-[var(--color-primary)]" />
                <h3 className="text-2xl font-bold mt-5">Our Mission</h3>
                <p className="text-gray-700 mt-3">
                  Empowering society through education, healthcare, culture and
                  service.
                </p>
              </div>

              <div className="bg-[var(--color-nav)] text-white p-8 rounded-2xl mt-12">
                <FaEye className="text-5xl text-[var(--color-primary)]" />
                <h3 className="text-2xl font-bold mt-5">Our Vision</h3>
                <p className="mt-3 text-gray-300">
                  Building a compassionate and value-driven society for future
                  generations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-4 bg-[var(--color-blue-bg)]">
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center">
              <span className="text-[var(--color-primary)] font-bold">
                OUR VALUES
              </span>

              <h2 className="text-4xl font-bold text-[var(--color-nav)] mt-3">
                Principles That Guide Us
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {values.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow hover:-translate-y-2 transition duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold mt-6 text-[var(--color-nav)]">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================== IMPACT ====================== */}

        <section className="relative py-4 overflow-hidden bg-[var(--color-nav)]">

          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[var(--color-primary)] opacity-10 blur-3xl"></div>

          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[var(--color-primary)] opacity-10 blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-5 relative z-10">

            <div className="text-center mb-16">

              <span className="uppercase tracking-[4px] text-[var(--color-primary-6)] font-semibold">
                OUR IMPACT
              </span>

              <h2 className="text-5xl font-black text-white mt-4">
                Together We Are Making A Difference
              </h2>

              <p className="text-gray-300 mt-5 max-w-3xl mx-auto leading-8">
                Every volunteer, every campaign and every contribution brings us
                one step closer to a stronger and more compassionate society.
              </p>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

              {stats.map((item, index) => (

                <div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-10 text-center hover:-translate-y-3 hover:border-[var(--color-primary)] transition-all duration-500"
                >

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-primary)] opacity-0 group-hover:opacity-10 transition"></div>

                  <div className="w-20 h-20 mx-auto rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-3xl shadow-lg">

                    {item.icon}

                  </div>

                  <h3 className="text-6xl font-black text-white mt-8">

                    {item.number}

                  </h3>

                  <p className="text-gray-300 mt-3 uppercase tracking-widest text-sm">

                    {item.title}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ====================== WHY CHOOSE US ====================== */}

        <section className="py-8 bg-[var(--color-blue-bg)]">

          <div className="max-w-7xl mx-auto px-5">

            <div className="text-center">

              <span className="uppercase tracking-[4px] text-[var(--color-primary)] font-semibold">
                WHY CHOOSE US
              </span>

              <h2 className="text-5xl font-black mt-4 text-[var(--color-nav)]">
                Building Trust Through Service
              </h2>

              <p className="max-w-3xl mx-auto mt-6 text-gray-500 leading-8">
                We believe true change comes from transparency, dedication and
                collective action. Every initiative reflects our commitment towards
                society.
              </p>

            </div>

            <div className="grid lg:grid-cols-3 gap-10 mt-20">

              {[
                {
                  icon: <FaAward />,
                  title: "Trusted Foundation",
                  desc: "Every donation and initiative is managed with complete transparency and accountability.",
                },
                {
                  icon: <FaUsers />,
                  title: "Community First",
                  desc: "Thousands of volunteers work together to create meaningful change across communities.",
                },
                {
                  icon: <FaGlobeAsia />,
                  title: "Nationwide Reach",
                  desc: "Serving people across multiple states through sustainable social welfare programs.",
                },
              ].map((item, index) => (

                <div
                  key={index}
                  className="group relative rounded-3xl overflow-hidden bg-white border border-gray-200 p-10 shadow-lg hover:shadow-2xl hover:-translate-y-4 transition-all duration-500"
                >

                  <div className="absolute left-0 top-0 w-full h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-5)] scale-x-0 group-hover:scale-x-100 origin-left transition duration-500"></div>

                  <div className="w-24 h-24 rounded-3xl bg-[var(--color-primary-3)] flex items-center justify-center text-5xl text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition duration-500">

                    {item.icon}

                  </div>

                  <h3 className="text-3xl font-bold mt-8 text-[var(--color-nav)]">

                    {item.title}

                  </h3>

                  <p className="text-gray-600 leading-8 mt-6">

                    {item.desc}

                  </p>

                  <button className="mt-8 flex items-center gap-2 text-[var(--color-primary)] font-semibold group-hover:gap-4 transition-all">

                    Learn More

                    <FaArrowRight />

                  </button>

                </div>

              ))}

            </div>

          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;