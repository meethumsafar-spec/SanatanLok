import React, { useRef } from "react";
import { Link } from "react-router-dom";

import {
    FaArrowRight,
    FaHeart,
    FaHandsHelping,
    FaHandHoldingHeart,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Scrollbar } from "swiper/modules";

import "swiper/css";
import "swiper/css/scrollbar";

/* =========================================================
   IMPACT STORIES
========================================================= */

const impactStories = [
    {
        id: 1,
        title: "Healthcare for Every Family",
        description:
            "Helping families access essential healthcare, medicines, and timely support when they need it most.",
        image:
            "https://images.unsplash.com/photo-1632661772592-7c6b753fcaed?auto=format&fit=crop&w=1200&q=85",
        size: "large",
    },
    {
        id: 2,
        title: "Hope Through Care",
        description:
            "Creating a compassionate environment where people can receive care with dignity and hope.",
        image:
            "https://images.unsplash.com/photo-1558261827-d0de98a628e8?auto=format&fit=crop&w=1200&q=85",
        size: "medium",
    },
    {
        id: 3,
        title: "Supporting Children",
        description:
            "Supporting children and families with resources that help build a healthier and brighter future.",
        image:
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
        size: "small",
    },
    {
        id: 4,
        title: "Care Beyond Treatment",
        description:
            "Our work goes beyond treatment by focusing on awareness, prevention, nutrition, and community wellbeing.",
        image:
            "https://images.unsplash.com/photo-1647541735875-ee07d6dce257?auto=format&fit=crop&w=1200&q=85",
        size: "large",
    },
    {
        id: 5,
        title: "Stronger Communities",
        description:
            "Working with communities to create lasting improvements in health, awareness, and quality of life.",
        image:
            "https://images.unsplash.com/photo-1708593330411-24d85eff0728?auto=format&fit=crop&w=1200&q=85",
        size: "medium",
    },
    {
        id: 7,
        title: "Health Awareness",
        description:
            "Spreading awareness so people can make informed decisions about their health and wellbeing.",
        image:
            "https://images.unsplash.com/photo-1602020234671-15fd6180428d?auto=format&fit=crop&w=1200&q=85",
        size: "medium",
    },
    {
        id: 8,
        title: "Serving With Compassion",
        description:
            "Our volunteers and supporters come together to make meaningful change in people's lives.",
        image:
            "https://images.unsplash.com/photo-1686797366685-6420f4bd9c2f?auto=format&fit=crop&w=1200&q=85",
        size: "large",
    },
    {
        id: 9,
        title: "Building Better Futures",
        description:
            "Investing in healthier communities today so that future generations can grow with greater opportunities.",
        image:
            "https://images.unsplash.com/photo-1624641224842-dffb493f6801?auto=format&fit=crop&w=1200&q=85",
        size: "small",
    },
    {
        id: 10,
        title: "Together We Care",
        description:
            "Real change happens when people come together with a shared commitment to humanity and service.",
        image:
            "https://images.unsplash.com/photo-1784816549134-abe939c0fc9e?auto=format&fit=crop&w=1200&q=85",
        size: "medium",
    },
];

/* =========================================================
   IMPACT CARD
========================================================= */

const ImpactCard = ({ item, mobile = false }) => {
    /*
     * Desktop:
     * Different card heights for masonry design.
     *
     * Mobile / Tablet:
     * Same fixed height for every card.
     */
    const desktopSizeClasses = {
        large: "lg:min-h-[480px]",
        medium: "lg:min-h-[350px]",
        small: "lg:min-h-[280px]",
    };

    return (
        <article
            className={`
                group relative w-full overflow-hidden
                rounded-[22px] sm:rounded-[24px]
                bg-white
                shadow-[0_12px_35px_rgba(18,43,80,0.10)]
                transition-all duration-500
                hover:-translate-y-1
                hover:shadow-[0_20px_45px_rgba(18,43,80,0.16)]

                ${
                    mobile
                        ? `
                            h-[340px]
                            min-h-[340px]
                            max-h-[340px]

                            sm:h-[360px]
                            sm:min-h-[360px]
                            sm:max-h-[360px]
                        `
                        : `
                            min-h-[280px]
                            ${desktopSizeClasses[item.size]}
                        `
                }
            `}
        >
            {/* =====================================================
                IMAGE
            ===================================================== */}

            <img
                src={item.image}
                alt={item.title}
                className="
                    absolute inset-0
                    h-full w-full
                    object-cover
                    transition-transform duration-700
                    group-hover:scale-[1.05]
                "
                loading="lazy"
            />

            {/* =====================================================
                DARK GRADIENT
            ===================================================== */}

            <div
                className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/85
                    via-black/35
                    to-black/5
                "
            />

            {/* =====================================================
                HOVER ORANGE OVERLAY
            ===================================================== */}

            <div
                className="
                    absolute inset-0
                    bg-[var(--color-primary)]/0
                    transition-all duration-500
                    group-hover:bg-[var(--color-primary)]/15
                "
            />

            {/* =====================================================
                DECORATIVE GLOW
            ===================================================== */}

            <div
                className="
                    pointer-events-none
                    absolute -right-16 -top-16
                    h-40 w-40
                    rounded-full
                    bg-white/10
                    blur-3xl
                    opacity-0
                    transition-opacity duration-500
                    group-hover:opacity-100
                "
            />

            {/* =====================================================
                HEART
            ===================================================== */}

            <div
                className="
                    absolute right-4 top-4
                    z-20
                    flex h-9 w-9
                    items-center justify-center
                    rounded-full
                    bg-white/90
                    text-[var(--color-primary)]
                    shadow-md
                    transition-all duration-300
                    group-hover:scale-105
                "
            >
                <FaHeart className="text-sm" />
            </div>

            {/* =====================================================
                CONTENT
            ===================================================== */}

            <div
                className="
                    absolute inset-x-0 bottom-0
                    z-10
                    p-4
                    sm:p-5
                    lg:p-6
                "
            >
                {/* Small Label */}
                <div
                    className="
                        mb-2
                        flex items-center gap-2
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.14em]
                        text-white/75
                        sm:text-xs
                    "
                >
                    <FaHandsHelping
                        className="
                            text-[var(--color-primary-2)]
                        "
                    />

                    <span>Making An Impact</span>
                </div>

                {/* =================================================
                    TITLE
                ================================================= */}

                <h3
                    className="
                        max-w-[92%]
                        text-base
                        font-semibold
                        leading-snug
                        text-white
                        sm:text-lg
                        lg:text-xl
                    "
                >
                    {item.title}
                </h3>

                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div
                    className={`
                        mt-2
                        max-w-[95%]
                        transition-all
                        duration-500

                        ${
                            mobile
                                ? `
                                    translate-y-0
                                    opacity-100
                                `
                                : `
                                    translate-y-3
                                    opacity-0
                                    group-hover:translate-y-0
                                    group-hover:opacity-100
                                `
                        }
                    `}
                >
                    <p
                        className="
                            text-xs
                            leading-5
                            text-white/85
                            sm:text-sm
                            sm:leading-6
                        "
                    >
                        {item.description}
                    </p>
                </div>

                {/* =================================================
                    ACTION
                ================================================= */}

                <div
                    className={`
                        mt-3
                        transition-all
                        duration-500

                        ${
                            mobile
                                ? `
                                    translate-y-0
                                    opacity-100
                                `
                                : `
                                    translate-y-3
                                    opacity-0
                                    group-hover:translate-y-0
                                    group-hover:opacity-100
                                `
                        }
                    `}
                >
                    <Link
                        to="/donate"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            text-xs
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:gap-3
                            sm:text-sm
                        "
                    >
                        Make a Difference

                        <FaArrowRight className="text-[10px]" />
                    </Link>
                </div>
            </div>
        </article>
    );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const EmotionalImpact = () => {
    const swiperRef = useRef(null);

    return (
        <section
            className="
                relative
                overflow-hidden
                bg-[var(--color-blue-bg)]
                py-4
                sm:py-6
                lg:py-8
            "
        >
            {/* =====================================================
                BACKGROUND DECORATIONS
            ===================================================== */}

            <div
                className="
                    pointer-events-none
                    absolute
                    -left-24
                    top-20
                    h-64
                    w-64
                    rounded-full
                    bg-[var(--color-primary)]/10
                    blur-3xl
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute
                    -right-24
                    bottom-10
                    h-72
                    w-72
                    rounded-full
                    bg-[var(--color-primary-2)]/10
                    blur-3xl
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/3
                    h-48
                    w-48
                    -translate-x-1/2
                    rounded-full
                    bg-white/60
                    blur-3xl
                "
            />

            {/* =====================================================
                CONTAINER
            ===================================================== */}

            <div
                className="
                    relative
                    z-10
                    mx-auto
                    w-full
                    max-w-[1400px]
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >
                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className="
                        mx-auto
                        mb-10
                        max-w-3xl
                        text-center
                        sm:mb-12
                        lg:mb-14
                    "
                >
                    {/* Hindi Badge */}

                    <div
                        className="
                            mb-4
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-[var(--color-primary)]/15
                            bg-white/75
                            px-4
                            py-2
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]
                            text-[var(--color-primary)]
                            shadow-sm
                            sm:text-xs
                        "
                    >
                        <FaHandHoldingHeart />

                        <span>
                            सेवा • संस्कार • समर्पण
                        </span>
                    </div>

                    {/* Main Heading */}

                    <h2
                        className="
                            primary-font
                            text-3xl
                            font-semibold
                            leading-tight
                            tracking-tight
                            text-[var(--color-nav)]
                            sm:text-4xl
                            lg:text-5xl
                        "
                    >
                        Real People.{" "}

                        <span
                            className="
                                text-[var(--color-primary)]
                            "
                        >
                            Real Change.
                        </span>
                    </h2>

                    {/* Description */}

                    <p
                        className="
                            mx-auto
                            mt-4
                            max-w-2xl
                            text-sm
                            leading-6
                            text-[var(--color-text-muted)]
                            sm:text-base
                            sm:leading-7
                        "
                    >
                        Behind every initiative is a real person, a real
                        family, and a real story. Together, we are creating
                        healthier communities and bringing hope where it is
                        needed most.
                    </p>
                </div>

                {/* =================================================
                    MOBILE + TABLET SWIPER
                ================================================= */}

                <div className="lg:hidden">
                    <div className="relative w-full min-w-0">
                        <Swiper
                            ref={swiperRef}
                            modules={[
                                Autoplay,
                                Scrollbar,
                            ]}
                            spaceBetween={14}
                            slidesPerView={1.08}
                            speed={650}
                            loop={true}
                            autoplay={{
                                delay: 3500,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            scrollbar={{
                                draggable: true,
                            }}
                            breakpoints={{
                                480: {
                                    slidesPerView: 1.15,
                                    spaceBetween: 15,
                                },

                                640: {
                                    slidesPerView: 1.65,
                                    spaceBetween: 18,
                                },

                                768: {
                                    slidesPerView: 2.05,
                                    spaceBetween: 18,
                                },

                                900: {
                                    slidesPerView: 2.25,
                                    spaceBetween: 20,
                                },
                            }}
                            className="
                                !w-full
                                !overflow-hidden
                                pb-10
                            "
                        >
                            {impactStories.map((item) => (
                                <SwiperSlide
                                    key={item.id}
                                    className="
                                        !h-[340px]
                                        sm:!h-[360px]
                                    "
                                >
                                    <ImpactCard
                                        item={item}
                                        mobile={true}
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>

                {/* =================================================
                    DESKTOP MASONRY
                ================================================= */}

                <div
                    className="
                        hidden
                        gap-5
                        lg:block
                        lg:columns-3
                    "
                >
                    {impactStories.map((item) => (
                        <div
                            key={item.id}
                            className="
                                mb-5
                                break-inside-avoid
                            "
                        >
                            <ImpactCard item={item} />
                        </div>
                    ))}
                </div>

                {/* =================================================
                    BOTTOM CTA
                ================================================= */}

                <div
                    className="
                        mx-auto
                        mt-12
                        max-w-3xl
                        text-center
                        sm:mt-14
                        lg:mt-16
                    "
                >
                    {/* Icon */}

                    <div
                        className="
                            mx-auto
                            mb-5
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-[var(--color-primary)]/10
                            text-[var(--color-primary)]
                        "
                    >
                        <FaHandHoldingHeart
                            className="text-xl"
                        />
                    </div>

                    {/* Heading */}

                    <h3
                        className="
                            primary-font
                            text-2xl
                            font-semibold
                            leading-tight
                            text-[var(--color-nav)]
                            sm:text-3xl
                            lg:text-4xl
                        "
                    >
                        Be Part of the Change
                    </h3>

                    {/* Description */}

                    <p
                        className="
                            mx-auto
                            mt-3
                            max-w-xl
                            text-sm
                            leading-6
                            text-[var(--color-text-muted)]
                            sm:text-base
                        "
                    >
                        Your support can help someone receive care,
                        discover hope, and take another step toward
                        a healthier life.
                    </p>

                    {/* Donate Button */}

                    <Link
                        to="/donate"
                        className="
                            mt-6
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            rounded-full
                            bg-[var(--color-primary)]
                            px-6
                            py-3
                            text-sm
                            font-semibold
                            text-white
                            shadow-lg
                            shadow-[var(--color-primary)]/20
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:bg-[var(--color-primary-dark)]
                            hover:gap-3
                            hover:shadow-xl
                        "
                    >
                        Donate & Make an Impact

                        <FaArrowRight
                            className="text-xs"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default EmotionalImpact;