import React, { useRef } from "react";
import { FaArrowLeft, FaArrowRight, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const emotionalImages = [
  {
    image:
      "https://images.unsplash.com/photo-1663126151156-39b72e6b738e?auto=format&fit=crop&w=1200&q=85",
    title: "A Helping Hand Can Change Everything",
    size: "large",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    title: "A Classroom Full of Possibilities",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1592290897024-e3772c2b5cae?auto=format&fit=crop&w=900&q=85",
    title: "Compassion Has No Boundaries",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/flagged/photo-1577604981316-298e453a19dd?auto=format&fit=crop&w=1000&q=85",
    title: "Together, We Can Lift Others",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1680759291364-085b80f197da?auto=format&fit=crop&w=1000&q=85",
    title: "Serving With Heart",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=900&q=85",
    title: "Care That Reaches Every Family",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542527114-3e9725c905cd?auto=format&fit=crop&w=900&q=85",
    title: "Let Every Child Rise",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1651002098132-fa076d029157?auto=format&fit=crop&w=1000&q=85",
    title: "No One Should Go to Bed Hungry",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
    title: "Community Is Our Strength",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1000&q=85",
    title: "Give Hope a Place to Grow",
    size: "medium",
  },
];

function EmotionalImpact() {
  const swiperRef = useRef(null);

  return (
    <section className="relative overflow-hidden bg-[var(--color-blue-bg)] py-4 sm:py-6 lg:py-8">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute left-0 top-40 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="pointer-events-none absolute bottom-20 right-0 h-96 w-96 rounded-full bg-green-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-5 py-2 text-sm font-bold uppercase tracking-wider text-orange-600">
            <FaHeart />
            Together We Can Make A Difference
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Every Life Has a{" "}
            <span className="text-orange-500">Story</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Behind every donation is a human being, a family, a dream, and a
            future waiting for a little hope.
          </p>
        </div>

        {/* =====================================================
            MOBILE + TABLET SWIPER
        ====================================================== */}
        <div className="relative lg:hidden">
          {/* Navigation Buttons */}
          <div className="mb-5 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous story"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full
                border border-gray-200
                bg-white
                text-gray-700
                shadow-md
                transition-all duration-300
                hover:border-orange-500
                hover:bg-orange-500
                hover:text-white
                active:scale-95
              "
            >
              <FaArrowLeft className="text-sm" />
            </button>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next story"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full
                border border-gray-200
                bg-white
                text-gray-700
                shadow-md
                transition-all duration-300
                hover:border-orange-500
                hover:bg-orange-500
                hover:text-white
                active:scale-95
              "
            >
              <FaArrowRight className="text-sm" />
            </button>
          </div>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Autoplay]}
            loop={true}
            speed={750}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            spaceBetween={16}
            slidesPerView={1.12}
            breakpoints={{
              480: {
                slidesPerView: 1.3,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.75,
                spaceBetween: 18,
              },
              768: {
                slidesPerView: 2.1,
                spaceBetween: 20,
              },
              900: {
                slidesPerView: 2.45,
                spaceBetween: 20,
              },
            }}
          >
            {emotionalImages.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="group relative overflow-hidden rounded-[1.75rem] shadow-lg">
                  <div className="relative h-[350px] sm:h-[370px] md:h-[390px]">
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="
                        absolute inset-0
                        h-full w-full
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-105
                      "
                    />

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    {/* Orange Hover Overlay */}
                    <div className="absolute inset-0 bg-orange-600/0 transition-all duration-500 group-hover:bg-orange-600/20" />

                    {/* Heart */}
                    <div
                      className="
                        absolute right-5 top-5
                        flex h-11 w-11
                        items-center justify-center
                        rounded-full
                        bg-white/20
                        text-white
                        backdrop-blur-md
                        transition-all duration-500
                        group-hover:scale-110
                        group-hover:bg-orange-500
                      "
                    >
                      <FaHeart />
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-black leading-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>

                      <div className="mt-4 flex items-center gap-2 text-sm font-bold text-white">
                        Make a Difference
                        <FaArrowRight className="text-xs" />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* =====================================================
            DESKTOP MASONRY
        ====================================================== */}
        <div className="hidden gap-5 lg:columns-3 lg:block">
          {emotionalImages.map((item, index) => (
            <div
              key={index}
              className={`
                group
                relative
                mb-5
                break-inside-avoid
                overflow-hidden
                rounded-[1.75rem]
                shadow-lg
                ${
                  item.size === "large"
                    ? "min-h-[520px]"
                    : item.size === "medium"
                    ? "min-h-[360px]"
                    : "min-h-[280px]"
                }
              `}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="
                  absolute inset-0
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Orange Hover */}
              <div className="absolute inset-0 bg-orange-600/0 transition-all duration-500 group-hover:bg-orange-600/20" />

              {/* Heart */}
              <div
                className="
                  absolute right-5 top-5
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  bg-white/20
                  text-white
                  backdrop-blur-md
                  transition-all duration-500
                  group-hover:scale-110
                  group-hover:bg-orange-500
                "
              >
                <FaHeart />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-black leading-tight text-white sm:text-2xl">
                  {item.title}
                </h3>

                <div
                  className="
                    mt-3 flex items-center gap-2
                    text-sm font-bold text-white
                    opacity-0
                    transition-all duration-500
                    group-hover:translate-x-1
                    group-hover:opacity-100
                  "
                >
                  Make a Difference
                  <FaArrowRight className="text-xs" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =====================================================
            BOTTOM MESSAGE
        ====================================================== */}
        <div className="mx-auto mt-12 max-w-4xl text-center sm:mt-16">
          <h3 className="text-3xl font-black leading-tight text-gray-900 sm:text-4xl">
            You Can Be Part of{" "}
            <span className="text-orange-500">Their Story.</span>
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
            A small contribution from you can become something much bigger
            in someone's life.
          </p>

          <Link
            to="/donation"
            className="
              mt-8
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-gradient-to-r
              from-[#ff7a00]
              to-[#ffad42]
              px-9
              py-4
              font-extrabold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-2xl
            "
          >
            <FaHeart />
            Donate & Make an Impact
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default EmotionalImpact;