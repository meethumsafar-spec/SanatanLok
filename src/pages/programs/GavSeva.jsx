import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  FaHeart,
  FaHandsHelping,
  FaLeaf,
  FaShieldAlt,
  FaHome,
  FaArrowRight,
  FaCheckCircle,
  FaPaw,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function GavSeva() {

    const navigate = useNavigate();

  const initiatives = [
    {
      icon: <FaHeart />,
      title: "Gau Care",
      description:
        "Providing nutritious food, clean water, shelter and compassionate daily care to cows in need.",
      image:
        "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=900&q=85",
    },
    {
      icon: <FaShieldAlt />,
      title: "Protection & Rescue",
      description:
        "Supporting the rescue and protection of vulnerable, abandoned and injured cows.",
      image:
        "https://images.unsplash.com/photo-1526202661503-4306bf91df05?auto=format&fit=crop&w=900&q=85",
    },
    {
      icon: <FaLeaf />,
      title: "Natural Care",
      description:
        "Promoting sustainable practices and traditional values connected with Gau Seva.",
      image:
        "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=85",
    },
    {
      icon: <FaHome />,
      title: "Gaushala Support",
      description:
        "Helping create safe, hygienic and peaceful spaces where cows can live with dignity.",
      image:
        "https://images.unsplash.com/photo-1673229266882-1a7520e819fc?auto=format&fit=crop&w=900&q=85",
    },
  ];

  const impactStats = [
    {
      number: "500+",
      title: "Cows Supported",
    },
    {
      number: "100+",
      title: "Seva Activities",
    },
    {
      number: "50+",
      title: "Rescue Efforts",
    },
    {
      number: "1000+",
      title: "Meals Provided",
    },
  ];

  return (
    <>
      <Header />

      <main className="bg-[var(--color-blue-bg)]">

        {/* =====================================================
            SECTION 1 - HERO
        ====================================================== */}
<section className="relative overflow-hidden bg-[#f7f3e9]">
  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1751454552614-e9562783dcf1?auto=format&fit=crop&w=1800&q=90"
      alt="Gau Seva"
      className="h-full w-full object-cover"
    />

    {/* More Transparent Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-[#f7f3e9]/90 via-[#f7f3e9]/65 to-[#f7f3e9]/10" />
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto flex min-h-[430px] max-w-7xl items-center px-6 py-12 lg:px-8 lg:py-14">
    <div className="max-w-xl">

      {/* Heading */}
      <h1 className="mb-5 text-3xl font-extrabold leading-[1.1] text-[#0c4b2f] sm:text-4xl md:text-5xl lg:text-[52px]">
        Serving Cows With
        <span className="block text-[#f26c0c]">
          Compassion & Care
        </span>
      </h1>

      {/* Description */}
      <p className="mb-7 max-w-lg text-sm leading-6 text-gray-600 sm:text-base md:text-lg">
        Gau Seva is an expression of compassion, responsibility and
        service. Through dedicated care, rescue and protection, we
        work towards creating a safer and more dignified life for
        every cow.
      </p>

      {/* Button */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => navigate("/donation")}
          className="group flex items-center gap-3 rounded-xl bg-[#f26c0c] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#de6206] sm:px-7 sm:py-3.5 sm:text-base"
        >
          Support Gau Seva

          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </button>
      </div>

    </div>
  </div>
</section>


        {/* =====================================================
            SECTION 2 - ABOUT GAU SEVA
        ====================================================== */}
        <section className="bg-white py-8 lg:py-8">

          <div className="mx-auto max-w-7xl px-6 lg:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

              {/* Images */}
              <div className="relative">

                <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-[#f26c0c]" />

                <img
                  src="https://plus.unsplash.com/premium_photo-1677850452987-d3ff550db018?auto=format&fit=crop&w=1100&q=90"
                  alt="Cow care"
                  className="relative z-10 h-[430px] w-full rounded-[2rem] object-cover shadow-xl"
                />

                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 z-20 rounded-2xl bg-white p-5 shadow-xl">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0c4b2f] text-white">
                      <FaHeart />
                    </div>

                    <div>
                      <p className="text-2xl font-extrabold text-[#0c4b2f]">
                        Seva
                      </p>

                      <p className="text-xs text-gray-500">
                        With compassion
                      </p>
                    </div>

                  </div>

                </div>

              </div>


              {/* Content */}
              <div>

                <h2 className="mt-4 mb-6 text-3xl font-extrabold leading-tight text-[#0c4b2f] md:text-4xl lg:text-5xl">
                  A Commitment To
                  <span className="block text-[#f26c0c]">
                    Compassionate Seva
                  </span>
                </h2>

                <p className="mb-5 text-base leading-7 text-gray-600">
                  Gau Seva is not simply about providing food or shelter. It
                  represents a deeper commitment to compassion, protection and
                  responsible care for animals that have been an important
                  part of our cultural heritage.
                </p>

                {/* Points */}
                <div className="space-y-4">

                  {[
                    "Nutritious food and clean drinking water",
                    "Medical support and veterinary care",
                    "Safe shelter and hygienic surroundings",
                    "Rescue and protection of vulnerable cows",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="mt-1 flex-shrink-0 text-[#f26c0c]" />

                      <span className="font-medium text-gray-700">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>
        </section>


        {/* =====================================================
            SECTION 3 - OUR INITIATIVES
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#f7faf9] py-6 lg:py-8">
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

            {/* Header */}
            <div className="mx-auto mb-14 max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#f26c0c]">
                What We Do
              </span>

              <h2 className="mt-4 mb-5 text-3xl font-extrabold text-[#0c4b2f] md:text-4xl lg:text-5xl">
                Our Gau Seva Initiatives
              </h2>

              <p className="text-base leading-7 text-gray-600 md:text-lg">
                From everyday care to rescue and protection, our initiatives
                are designed to provide meaningful support and create a
                compassionate environment for cows.
              </p>

            </div>


            {/* Cards */}
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">

              {initiatives.map((item, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-[1.75rem] border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >

                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                    {/* Icon */}
                    <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f26c0c] text-white shadow-lg transition-transform duration-500 group-hover:scale-110">
                      {item.icon}
                    </div>

                  </div>

                  {/* Content */}
                  <div className="p-6">

                    <h3 className="mb-3 text-xl font-bold text-[#0c4b2f]">
                      {item.title}
                    </h3>

                    <p className="mb-5 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>

                    <button className="group/link flex items-center gap-2 text-sm font-bold text-[#0c4b2f]">
                      Learn More

                      <FaArrowRight className="transition-transform duration-300 group-hover/link:translate-x-1.5" />
                    </button>

                  </div>

                </div>
              ))}

            </div>

          </div>
        </section>


        {/* =====================================================
            SECTION 4 - IMPACT + CTA
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#0c4b2f] py-6 lg:py-8">

          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=85"
              alt=""
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#063c27]/90" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

            {/* Header */}
            <div className="mx-auto mb-12 max-w-3xl text-center">

              <h2 className="mt-4 mb-5 text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
                Every Act Of Seva
                <span className="block text-[#ff9f43]">
                  Makes A Difference
                </span>
              </h2>

              <p className="text-base leading-7 text-white/70 md:text-lg">
                With the support of our donors, volunteers and well-wishers,
                we continue working towards compassionate and responsible
                Gau Seva.
              </p>

            </div>


            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">

              {impactStats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.08] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.13]"
                >

                  <div className="mb-2 text-3xl font-extrabold text-white md:text-4xl">
                    {stat.number}
                  </div>

                  <p className="text-sm text-white/60">
                    {stat.title}
                  </p>

                </div>
              ))}

            </div>


            {/* CTA */}
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.06] px-6 py-6 backdrop-blur-sm md:flex-row md:px-8">

              <div className="text-center md:text-left">

                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#ff9f43]">
                  Become A Seva Partner
                </p>

                <h3 className="text-xl font-bold text-white">
                  Your support can provide care, food and protection.
                </h3>

              </div>

              <button onClick={() => navigate("/donation")} className="group flex shrink-0 items-center gap-3 rounded-xl bg-[#f26c0c] px-6 py-3.5 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7a00]">

                Join Gau Seva

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />

              </button>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default GavSeva;