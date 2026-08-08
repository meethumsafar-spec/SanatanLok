import React from "react";
import {
  FaHeart,
  FaGraduationCap,
  FaHandHoldingHeart,
  FaStethoscope,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";

const impactCards = [
  {
    icon: <FaUtensils />,
    amount: "₹500",
    title: "A Meal With Dignity",
    description:
      "Help provide nutritious meals to someone who may otherwise go hungry.",
  },
  {
    icon: <FaGraduationCap />,
    amount: "₹1,000",
    title: "A Step Toward Education",
    description:
      "Support learning materials and educational opportunities for children.",
  },
  {
    icon: <FaStethoscope />,
    amount: "₹2,500",
    title: "Care When It Matters",
    description:
      "Help communities access essential healthcare and medical support.",
  },
];

function SmallActBigChange() {
  return (
    <section className="relative overflow-hidden bg-[#fff8f1] py-20 sm:py-24 lg:py-28">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-green-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-5 py-2 text-sm font-bold uppercase tracking-wider text-orange-600">
            <FaHeart />
            Every Contribution Matters
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            One Small Act.
            <br />
            <span className="text-orange-500">
              One Big Change.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            You don't need to give a lot to make a difference.
            Sometimes, a small act of kindness becomes someone's biggest
            reason to hope.
          </p>
        </div>

        {/* Impact Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {impactCards.map((card, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >

              {/* Top Gradient */}
              <div className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-[#ff7a00] to-[#ffb347]" />

              {/* Icon */}
              <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500 transition-all duration-500 group-hover:bg-orange-500 group-hover:text-white">
                  {card.icon}
                </div>

                <span className="text-3xl font-black text-gray-900">
                  {card.amount}
                </span>
              </div>

              {/* Content */}
              <h3 className="mt-8 text-2xl font-black text-gray-900">
                {card.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-gray-600">
                {card.description}
              </p>

              {/* Bottom */}
              <div className="mt-7 flex items-center gap-2 text-sm font-bold text-orange-500 transition-all duration-300 group-hover:gap-4">
                Make an Impact
                <FaArrowRight className="text-xs" />
              </div>

            </div>
          ))}
        </div>

        {/* Emotional CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[2.5rem] bg-[#0c4b2f] px-6 py-12 text-center sm:px-12 sm:py-16">

          {/* Background Heart */}
          <FaHeart className="pointer-events-none absolute -right-10 -top-10 text-[220px] text-white/[0.04]" />

          <div className="relative mx-auto max-w-3xl">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl text-white shadow-lg">
              <FaHandHoldingHeart />
            </div>

            <h3 className="mt-7 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Someone's Tomorrow
              <br />
              Can Start With You.
            </h3>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/75">
              Your kindness can become a child's opportunity, a family's
              meal, someone's healthcare, or simply a reason to believe
              that they are not alone.
            </p>

            <button
              type="button"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff7a00] to-[#ffad42] px-9 py-4 text-base font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <FaHeart />
              I Want to Help
              <FaArrowRight className="text-sm" />
            </button>

            <p className="mt-5 text-xs font-medium text-white/50">
              Every act of kindness matters.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}

export default SmallActBigChange;