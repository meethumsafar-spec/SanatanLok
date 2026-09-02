import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";

import "../../assets/font/fonts.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

import slide1 from "../../assets/slider/slide1.jpeg";
import slide3 from "../../assets/slider/slide2.jpeg";
import slide2 from "../../assets/slider/slide1.jpeg";
import { useRef } from "react";

const slides = [
    {
        image: slide1,
        title: (
            <>
                Serving Humanity
                <br />
                <span className="italic font-medium">Is</span> the Highest
                <span className="italic font-medium"> Worship.</span>
            </>
        ),
        desc:
            "Every act of kindness strengthens lives, communities and the timeless values of Sanatan Dharma.",
    },
    {
        image: slide2,
        title: (
            <>
                The Spirit of
                <br />
                Sanatan Lives Through
                <span className="italic font-medium"> Seva.</span>
            </>
        ),
        desc:
            "Building a compassionate society through healthcare, education, Gau Seva and cultural preservation.",
    },
    {
        image: slide3,
        title: (
            <>
                Together
                <span className="italic font-medium"> For </span>
                Dharma,
                <br />
                Together
                <span className="italic font-medium"> For </span>
                Humanity
            </>
        ),
        desc:
            "Creating lasting social impact through education, healthcare, disaster relief and environmental protection.",
    },
];

export default function HeroSlider() {

    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <Swiper
            modules={[Autoplay, Pagination, EffectFade, Navigation]}
            effect="fade"
            loop
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
            }}
            pagination={{
                clickable: true,
            }}
            navigation={{
                prevEl: ".hero-prev",
                nextEl: ".hero-next",
            }}
            onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
            }}
            className="h-[580px]"
        >

            <button ref={prevRef} className="hero-prev absolute left-6 cursor-pointer top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-[var(--color-nav)]/80 hover:bg-[var(--color-primary)] text-white flex items-center justify-center">
                ❮
            </button>

            <button ref={nextRef} className="hero-next absolute right-6 cursor-pointer top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-[var(--color-nav)]/80 hover:bg-[var(--color-primary)] text-white flex items-center justify-center">
                ❯
            </button>

            {slides.map((slide, index) => (
                <SwiperSlide key={index}>
                    <div
                        className="relative h-[580px] bg-cover bg-center"
                        style={{
                            backgroundImage: `url(${slide.image})`,
                        }}
                    >
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-white/60"></div>

                        {/* Content */}
                        <div className="relative z-10 h-full flex items-center justify-center">
                            <div className="max-w-5xl text-center px-6">
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl main-font font-extrabold text-[var(--color-deep)] leading-tight drop-shadow-lg">
                                    {slide.title}
                                </h1>

                                <p className="mt-8 text-base sm:text-lg md:text-2xl text-black font-medium max-w-4xl mx-auto">
                                    {slide.desc}
                                </p>

                                <button className="mt-10 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold text-xl px-10 py-4 rounded-full shadow-[0_0_35px_rgba(255,119,0,.7)] transition duration-300">
                                    Donate Now
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}