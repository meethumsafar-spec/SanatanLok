import {
    FaHandsHelping,
    FaOm,
    FaPrayingHands,
} from "react-icons/fa";
import { SiHappycow } from "react-icons/si";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const values = [
    {
        icon: <FaHandsHelping />,
        title: "SEVA",
        desc: "Serving humanity with compassion, dedication, and selfless action.",
        image:
            "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=85",
    },
    {
        icon: <FaOm />,
        title: "DHARMA",
        desc: "Preserving and promoting the timeless values of Sanatan Dharma.",
        image:
            "https://images.unsplash.com/photo-1619896132143-2c1788704029?auto=format&fit=crop&w=900&q=85",
    },
    {
        icon: <SiHappycow />,
        title: "GAU SEVA",
        desc: "Protection, care and welfare of cows with love and responsibility.",
        image:
            "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=900&q=85",
    },
    {
        icon: <FaPrayingHands />,
        title: "SANSKAR",
        desc: "Inspiring future generations through ethics, culture and spirituality.",
        image:
            "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=85",
    },
];

function ValueCard({ item }) {
    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                bg-white
                h-[430px]
                border
                border-gray-200
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-500
                hover:-translate-y-3
            "
        >
            {/* ================= IMAGE ================= */}
            <img
                src={item.image}
                alt={item.title}
                className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                "
            />

            {/* ================= IMAGE OVERLAY ================= */}
            <div
                className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/90
                    via-black/55
                    to-black/20
                "
            />

            {/* ================= PRIMARY HOVER OVERLAY ================= */}
            <div
                className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[var(--color-primary)]/90
                    via-[var(--color-primary)]/30
                    to-transparent
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-500
                "
            />

            {/* ================= TOP STRIP ================= */}
            <div
                className="
                    absolute
                    top-0
                    left-0
                    w-full
                    h-2
                    bg-gradient-to-r
                    from-[var(--color-primary)]
                    via-[var(--color-primary-4)]
                    to-[var(--color-primary-5)]
                "
            />

            {/* ================= CONTENT ================= */}
            <div
                className="
                    relative
                    z-10
                    h-full
                    p-8
                    flex
                    flex-col
                    justify-end
                "
            >
                {/* ================= ICON ================= */}
                <div className="mb-auto pt-4">
                    <div
                        className="
                            relative
                            mx-auto
                            w-20
                            h-20
                            rounded-full
                            bg-white/15
                            backdrop-blur-md
                            border
                            border-white/30
                            text-white
                            flex
                            items-center
                            justify-center
                            text-4xl
                            shadow-2xl
                            transition-all
                            duration-500
                            group-hover:rotate-12
                            group-hover:scale-110
                            group-hover:bg-white
                            group-hover:text-[var(--color-primary)]
                        "
                    >
                        {item.icon}
                    </div>
                </div>

                {/* ================= TEXT CONTENT ================= */}
                <div>
                    <h3 className="text-2xl font-black text-white tracking-wide">
                        {item.title}
                    </h3>

                    <div
                        className="
                            mt-3
                            w-12
                            h-1
                            rounded-full
                            bg-[var(--color-primary)]
                            group-hover:bg-white
                            transition-colors
                            duration-300
                        "
                    />

                    <p className="mt-5 text-white/85 leading-7 text-[15px]">
                        {item.desc}
                    </p>

                    <button
                        type="button"
                        className="
                            mt-7
                            text-white
                            font-bold
                            flex
                            items-center
                            gap-2
                            group-hover:gap-4
                            transition-all
                            duration-300
                        "
                    >
                        Learn More

                        <span className="text-xl">
                            →
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function WelcomeSection() {
    return (
        <section className="py-4 pt-0 lg:py-8 bg-[var(--color-blue-bg)]">
            <div className="max-w-7xl mx-auto px-5">

                {/* ================= HEADING ================= */}
                <div className="text-center">

                    <h2
                        className="
                            text-[28px]
                            sm:text-4xl
                            lg:text-5xl
                            font-extrabold
                            text-black
                            leading-[1.15]
                            tracking-tight
                            text-balance
                        "
                    >
                        Welcome to Sanatanlok
                        <br className="hidden sm:block" />
                        Kalyan Foundation
                    </h2>

                    {/* Divider */}
                    <div className="flex justify-center items-center mt-5 mb-8">
                        <div className="w-16 h-[2px] bg-gray-500" />

                        <div className="w-16 h-[5px] bg-[var(--color-primary)] rounded-full" />

                        <div className="w-16 h-[2px] bg-gray-500" />
                    </div>

                    {/* Description */}
                    <p
                        className="
                            max-w-5xl
                            mx-auto
                            text-[17px]
                            sm:text-[18px]
                            leading-8
                            sm:leading-9
                            text-[#222]
                        "
                        style={{ fontFamily: "Georgia" }}
                    >
                        At Sanatanlok Kalyan Foundation, we believe that true
                        devotion is expressed through selfless service. Inspired
                        by the timeless principles of Sanatan Dharma, we work to
                        uplift communities through healthcare, education, Gau
                        Seva, environmental conservation, and humanitarian
                        initiatives, creating a compassionate and stronger
                        Bharat for generations to come.
                    </p>
                </div>

                {/* ================= CARDS ================= */}
                <div className="relative mt-16 sm:mt-20 lg:mt-24">

                    {/* Background Glow */}
                    <div className="absolute inset-0 pointer-events-none">

                        <div
                            className="
                                absolute
                                left-10
                                top-20
                                w-60
                                h-60
                                rounded-full
                                bg-[var(--color-primary-3)]
                                blur-3xl
                                opacity-30
                            "
                        />

                        <div
                            className="
                                absolute
                                right-10
                                bottom-0
                                w-72
                                h-72
                                rounded-full
                                bg-[var(--color-primary-3)]
                                blur-3xl
                                opacity-30
                            "
                        />

                    </div>

                    {/* ================================================= */}
                    {/* MOBILE SWIPER */}
                    {/* ================================================= */}

                    <div className="relative z-10 block md:hidden">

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
                            className="welcome-swiper !pb-10"
                        >
                            {values.map((item, index) => (
                                <SwiperSlide
                                    key={index}
                                    className="!h-auto"
                                >
                                    <ValueCard item={item} />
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
                            md:grid
                            md:grid-cols-2
                            xl:grid-cols-4
                            gap-8
                            relative
                            z-10
                        "
                    >
                        {values.map((item, index) => (
                            <ValueCard
                                key={index}
                                item={item}
                            />
                        ))}
                    </div>

                </div>
            </div>

            {/* ================= MOBILE DOT STYLE ================= */}
            <style>
                {`
                    .welcome-swiper .swiper-pagination {
                        bottom: 0;
                    }

                    .welcome-swiper .swiper-pagination-bullet {
                        width: 8px;
                        height: 8px;
                        opacity: 0.35;
                        background: var(--color-primary);
                        transition: all 0.3s ease;
                    }

                    .welcome-swiper .swiper-pagination-bullet-active {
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
