import React from "react";
import { FaArrowRight, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const impactImages = [
 {
  image:
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=85",
  title: "Education",
  description: "Give a child the opportunity to learn and dream.",
  size: "large",
},
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=85",
    title: "A Brighter Future",
    description: "Your support can change a child's tomorrow.",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=900&q=85",
    title: "Healthcare",
    description: "Helping communities access essential healthcare.",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=900&q=85",
    title: "Food & Seva",
    description: "A simple meal can bring hope and dignity.",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=85",
    title: "Together We Serve",
    description: "Small acts of kindness create lasting impact.",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=900&q=85",
    title: "Community",
    description: "Building stronger and more caring communities.",
    size: "small",
  },
  {
  image:
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
  title: "Togetherness",
  description: "When we come together, our collective kindness creates lasting change.",
  size: "small",
},
];

function DonationImpact() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-blue-bg)] py-20 sm:py-24 lg:py-28">
      
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-green-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-5 py-2 text-sm font-bold uppercase tracking-wider text-orange-600">
            <FaHeart className="text-orange-500" />
            Your Support Matters
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your Kindness Can{" "}
            <span className="text-orange-500">
              Change a Life
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Every contribution becomes education, healthcare, food, dignity,
            and hope for someone who needs it. Together, we can turn compassion
            into meaningful action.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

          {impactImages.map((item, index) => (
            <div
              key={index}
              className={`
                group relative overflow-hidden rounded-3xl
                shadow-lg transition-all duration-500
                hover:-translate-y-2 hover:shadow-2xl
                ${
                  item.size === "large"
                    ? "md:col-span-2 md:row-span-2 min-h-[500px]"
                    : item.size === "medium"
                    ? "lg:col-span-2 min-h-[280px]"
                    : "min-h-[280px]"
                }
              `}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-orange-600/0 transition-all duration-500 group-hover:bg-orange-600/15" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">

                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-orange-500">
                  <FaHeart className="text-sm" />
                </div>

                <h3 className="text-2xl font-black text-white sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  Learn More
                  <FaArrowRight className="text-xs" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0c4b2f] via-[#12633d] to-[#0c4b2f] px-6 py-10 text-center shadow-xl sm:px-10 sm:py-12">

          <div className="mx-auto max-w-3xl">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-orange-400">
              <FaHeart className="text-2xl" />
            </div>

            <h3 className="text-3xl font-black text-white sm:text-4xl">
              Be the Reason Someone Smiles Today
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Your generosity can create opportunities, restore dignity, and
              bring hope to families and communities.
            </p>

            <Link
                to="/donation"
              type="button"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff7a00] to-[#ffad42] px-8 py-4 text-base font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Donate Now
              <FaArrowRight />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default DonationImpact;