import {
  FaArrowRight,
  FaGraduationCap,
  FaHeartbeat,
  FaLeaf,
  FaHandsHelping,
} from "react-icons/fa";

import EducationImg from "../../assets/initiatives/education.jpg";
import HealthImg from "../../assets/initiatives/health.jpg";
import FoodDonationImg from "../../assets/seva/food-destribution.png";
import GauSevaImg from "../../assets/initiatives/gauseva.avif";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const initiatives = [
  {
    image: EducationImg,
    icon: <FaGraduationCap />,
    title: "Education",
    desc: "Providing educational assistance, scholarships and learning opportunities to empower future generations.",
  },
  {
    image: HealthImg,
    icon: <FaHeartbeat />,
    title: "Healthcare",
    desc: "Medical camps, blood donation drives and healthcare awareness programs for underserved communities.",
  },
  {
    image: GauSevaImg,
    icon: <FaHandsHelping />,
    title: "Gau Seva",
    desc: "Dedicated to the protection, care and welfare of cows while promoting traditional values.",
  },
  {
    image: FoodDonationImg,
    icon: <FaLeaf />,
    title: "Food Donations",
    desc: "Supporting local communities through food donations and sustainable farming practices.",
  },
];

function InitiativeCard({ item }) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-md
        hover:shadow-xl
        transition-all
        duration-500
        h-full
      "
    >
      {/* ================= IMAGE ================= */}
      <div className="relative overflow-hidden h-52">
        <img
          src={item.image}
          alt={item.title}
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Icon */}
        <div
          className="
            absolute
            top-4
            left-4
            w-12
            h-12
            rounded-xl
            bg-white
            text-[var(--color-primary)]
            flex
            items-center
            justify-center
            text-2xl
            shadow-lg
          "
        >
          {item.icon}
        </div>

        {/* Category */}
        <div className="absolute bottom-4 left-4">
          <span
            className="
              bg-[var(--color-primary)]
              text-white
              px-3
              py-1.5
              rounded-full
              text-xs
              font-bold
            "
          >
            {item.title}
          </span>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="p-5 flex flex-col min-h-[190px]">
        <h3 className="text-xl font-bold text-[var(--color-nav)]">
          {item.title}
        </h3>

        <p className="mt-3 text-gray-600 leading-6 text-sm line-clamp-3">
          {item.desc}
        </p>

        <button
          type="button"
          className="
            mt-auto
            pt-5
            flex
            items-center
            gap-2
            text-[var(--color-primary)]
            text-sm
            font-bold
            transition-all
            duration-300
            group-hover:gap-3
          "
        >
          Learn More

          <FaArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />
        </button>
      </div>
    </div>
  );
}

export default function InitiativeSection() {
  return (
    <section className="py-4 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-5">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-12 sm:mb-16">

          <span
            className="
              inline-block
              text-sm
              uppercase
              tracking-[4px]
              text-[var(--color-primary)]
              font-semibold
            "
          >
            OUR INITIATIVES
          </span>

          <h2
            className="
              mt-4
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-black
              text-[var(--color-nav)]
            "
          >
            Serving Society Through
            <br className="hidden sm:block" />
            Meaningful Action
          </h2>

          {/* Divider */}
          <div className="flex justify-center items-center mt-6">
            <div className="w-16 h-[2px] bg-gray-400" />

            <div className="w-20 h-[5px] rounded-full bg-[var(--color-primary)]" />

            <div className="w-16 h-[2px] bg-gray-400" />
          </div>

          <p className="max-w-3xl mx-auto mt-8 text-gray-600 leading-8 text-lg">
            Every initiative reflects our commitment to selfless service,
            compassion and the timeless values of Sanatan Dharma.
          </p>
        </div>

        {/* ================================================= */}
        {/* MOBILE SWIPER */}
        {/* ================================================= */}

        <div className="block sm:hidden">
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
            className="initiative-swiper !pb-10"
          >
            {initiatives.map((item, index) => (
              <SwiperSlide
                key={index}
                className="!h-auto"
              >
                <InitiativeCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ================================================= */}
        {/* TABLET / DESKTOP GRID */}
        {/* ================================================= */}

        <div
          className="
            hidden
            sm:grid
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-6
          "
        >
          {initiatives.map((item, index) => (
            <InitiativeCard
              key={index}
              item={item}
            />
          ))}
        </div>

      </div>

      {/* ================= MOBILE SWIPER DOT STYLE ================= */}
      <style>
        {`
          .initiative-swiper .swiper-pagination {
            bottom: 0;
          }

          .initiative-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            opacity: 0.35;
            background: var(--color-primary);
            transition: all 0.3s ease;
          }

          .initiative-swiper .swiper-pagination-bullet-active {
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
