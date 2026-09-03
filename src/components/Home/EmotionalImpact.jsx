import React, { useRef } from "react";
import { FaArrowLeft, FaArrowRight, FaArrowRight as FaArrowRightIcon, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Scrollbar } from "swiper/modules";

import "swiper/css";
import "swiper/css/scrollbar";

const emotionalImages = [
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
    title: "Every Child Deserves a Dream",
    size: "large",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=900&q=85",
    title: "Hope Begins With Education",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=85",
    title: "Together We Can Help",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=1000&q=85",
    title: "Care When It Matters",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=1000&q=85",
    title: "A Meal Can Bring Hope",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=85",
    title: "Hands That Serve",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    title: "Building A Better Future",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=1000&q=85",
    title: "Stronger Together",
    size: "medium",
  },
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=85",
    title: "Kindness Creates Change",
    size: "small",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1000&q=85",
    title: "Be Someone's Hope",
    size: "medium",
  },
];

function EmotionalImpact() {
  const swiperRef = useRef(null);

  return (
    <section className="relative overflow-hidden bg-[var(--color-blue-bg)]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute left-0 top-40 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="pointer-events-none absolute bottom-20 right-0 h-96 w-96 rounded-full bg-green-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-5 py-2 text-sm font-bold uppercase tracking-wider text-orange-600">
            <FaHeart />
            Together We Can Make A Difference
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Every Life Has a{" "}
            <span className="text-orange-500">Story</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Behind every donation is a human being, a family, a dream, and a
            future waiting for a little hope.
          </p>
        </div>

        {/* =========================================================
            MOBILE + TABLET SWIPER
        ========================================================== */}
        <div className="relative lg:hidden">
          {/* Custom Navigation */}
          <div className="mb-5 flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => swiperRef.current?.slidePrev()}
              className="
                flex h-10 w-10 items-center justify-center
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
                sm:h-11 sm:w-11
              "
            >
              <FaArrowLeft className="text-sm" />
            </button>

            <button
              type="button"
              aria-label="Next"
              onClick={() => swiperRef.current?.slideNext()}
              className="
                flex h-10 w-10 items-center justify-center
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
                sm:h-11 sm:w-11
              "
            >
              <FaArrowRight className="text-sm" />
            </button>
          </div>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Autoplay, Scrollbar]}
            loop={true}
            speed={700}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            scrollbar={{
              draggable: true,
              hide: false,
            }}
            spaceBetween={16}
            slidesPerView={1.08}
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
                slidesPerView: 2.4,
                spaceBetween: 20,
              },
            }}
            className="emotional-impact-swiper !pb-8"
          >
            {emotionalImages.map((item, index) => (
              <SwiperSlide key={index}>
                <div
                  className="
                    group relative mb-2
                    overflow-hidden rounded-[1.75rem]
                    shadow-lg
                  "
                >
                  {/* Image */}
                  <div className="relative h-[350px] sm:h-[370px] md:h-[390px]">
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

                    {/* Hover Overlay */}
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

                    {/* Text */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-black text-white sm:text-2xl">
                        {item.title}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-sm font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        Make a Difference
                        <FaArrowRightIcon className="text-xs" />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Mobile Swiper Scrollbar Styling */}
          <style>
            {`
              .emotional-impact-swiper .swiper-scrollbar {
                bottom: 0 !important;
                left: 0 !important;
                width: 100% !important;
                height: 4px !important;
                border-radius: 9999px;
                background: rgba(0, 0, 0, 0.08);
              }

              .emotional-impact-swiper .swiper-scrollbar-drag {
                border-radius: 9999px;
                background: #ff7a00;
              }
            `}
          </style>
        </div>

        {/* =========================================================
            DESKTOP MASONRY
        ========================================================== */}
        <div className="hidden columns-1 gap-5 sm:columns-2 lg:columns-3 lg:block">
          {emotionalImages.map((item, index) => (
            <div
              key={index}
              className={`
                group relative mb-5
                break-inside-avoid
                overflow-hidden rounded-[1.75rem]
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

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-orange-600/0 transition-all duration-500 group-hover:bg-orange-600/20" />

              {/* Heart */}
              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-500">
                <FaHeart />
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-black text-white sm:text-2xl">
                  {item.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Make a Difference
                  <FaArrowRight className="text-xs" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mx-auto mt-16 max-w-4xl text-center">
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