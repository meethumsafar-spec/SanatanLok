import {
  FaDonate,
  FaHandHoldingHeart,
  FaUsers,
  FaUserCheck,
} from "react-icons/fa";

import "../../assets/font/fonts.css";
import { Link } from "react-router-dom";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const cards = [
  {
    icon: <FaDonate />,
    title: "Donate",
    heading: "Support Dharma",
    desc: "Your contribution empowers initiatives in healthcare, education, environmental conservation, animal welfare, disaster relief, and spiritual awareness across Bharat.",
    btn: "DONATE",
    link: "/donation",
  },
  {
    icon: <FaHandHoldingHeart />,
    title: "Fundraising Campaigns",
    heading: "Be the Reason\nSomeone Smiles",
    desc: "Your generosity fuels life-changing campaigns that bring hope, dignity, and opportunity to those who need it most.",
    btn: "View Campaigns",
    link: "/campaigns",
  },
  {
    icon: <FaUsers />,
    title: "Member Registration",
    heading: "Be a Part of\nSomething Greater",
    desc: "Become a part of our growing family of volunteers, supporters, and change makers committed to selfless service and nation building.",
    btn: "Registration Now",
    link: "/auth/sign-up",
  },
  {
    icon: <FaUserCheck />,
    title: "Member Verification",
    heading: "Verify\nYour Membership",
    desc: "Confirm your membership details and stay connected with the SanatanLok Kalyan Foundation community.",
    btn: "View Member",
    link: "/auth/sign-in",
  },
];

const ActionCard = ({ item }) => {
  return (
    <div
      className="
        group
        relative
        bg-white
        rounded-[24px]
        border
        border-gray-200
        overflow-hidden
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
        h-full
      "
    >
      {/* Top Gradient */}
      <div
        className="
          h-2
          bg-gradient-to-r
          from-[var(--color-primary)]
          via-[var(--color-primary-2)]
          to-[var(--color-primary-5)]
        "
      />

      {/* Decorative Circle */}
      <div
        className="
          absolute
          right-0
          top-0
          w-36
          h-36
          rounded-full
          bg-[var(--color-primary-3)]
          opacity-30
          translate-x-16
          -translate-y-16
          group-hover:scale-125
          transition
          duration-700
        "
      />

      <div className="relative p-7 sm:p-8 flex flex-col h-full">

        {/* Icon */}
        <div
          className="
            w-16
            h-16
            rounded-2xl
            bg-[var(--color-primary-3)]
            text-[var(--color-primary)]
            flex
            items-center
            justify-center
            text-3xl
            transition-all
            duration-500
            group-hover:bg-[var(--color-primary)]
            group-hover:text-white
            group-hover:rotate-6
            shrink-0
          "
        >
          {item.icon}
        </div>

        {/* Small Label */}
        <span
          className="
            mt-7
            text-xs
            uppercase
            tracking-[3px]
            font-bold
            text-[var(--color-primary)]
          "
        >
          {item.title}
        </span>

        {/* Heading */}
        <h3
          className="
            mt-3
            text-[26px]
            sm:text-[28px]
            leading-9
            font-black
            text-[var(--color-nav)]
            whitespace-pre-line
          "
          style={{ fontFamily: "Georgia" }}
        >
          {item.heading}
        </h3>

        {/* Divider */}
        <div
          className="
            w-14
            h-1
            rounded-full
            bg-[var(--color-primary)]
            mt-6
            mb-6
            transition-all
            duration-500
            group-hover:w-24
          "
        />

        {/* Description */}
        <p className="text-gray-600 leading-7 text-[15px] flex-grow">
          {item.desc}
        </p>

        {/* CTA */}
        <Link
          to={item.link}
          className="
            mt-8
            flex
            items-center
            gap-3
            text-[var(--color-primary)]
            font-semibold
            transition-all
            duration-300
            group-hover:gap-5
          "
        >
          {item.btn}

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="
              w-4
              h-4
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>

      {/* Bottom Hover Border */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-[var(--color-primary)]
          group-hover:w-full
          transition-all
          duration-500
        "
      />
    </div>
  );
};

export default function ActionSection() {
  return (
    <section className="bg-[var(--color-blue-bg)] py-6">
      <div className="max-w-7xl mx-auto px-5">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-12 sm:mb-16">

          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-extrabold
              text-black
              main-font
            "
          >
            Take Action In One Click
          </h2>

          <div className="flex justify-center items-center mt-5">
            <div className="w-16 h-[2px] bg-gray-500" />

            <div className="w-16 h-[5px] bg-[var(--color-primary)] rounded-full" />

            <div className="w-16 h-[2px] bg-gray-500" />
          </div>
        </div>

        {/* ===================================================== */}
        {/* MOBILE SWIPER */}
        {/* ===================================================== */}

        <div className="block md:hidden">

          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={18}
            loop={true}
            speed={700}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            pagination={{
              clickable: true,
            }}
            className="action-swiper !pb-10"
          >
            {cards.map((item, index) => (
              <SwiperSlide
                key={index}
                className="!h-auto"
              >
                <ActionCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

        {/* ===================================================== */}
        {/* TABLET / DESKTOP GRID */}
        {/* ===================================================== */}

        <div
          className="
            hidden
            md:grid
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
            mt-16
          "
        >
          {cards.map((item, index) => (
            <ActionCard
              key={index}
              item={item}
            />
          ))}
        </div>

      </div>

      {/* ================= MOBILE DOT STYLE ================= */}
      <style>
        {`
          .action-swiper .swiper-pagination {
            bottom: 0;
          }

          .action-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            opacity: 0.35;
            background: var(--color-primary);
            transition: all 0.3s ease;
          }

          .action-swiper .swiper-pagination-bullet-active {
            width: 24px;
            border-radius: 999px;
            opacity: 1;
            background: var(--color-primary);
          }
        `}
      </style>
    </section>
  );
}