import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";

import Video_1 from "../../assets/video/1.mp4";
import Video_2 from "../../assets/video/5.mp4";
import Video_3 from "../../assets/video/6.mp4";
import Video_4 from "../../assets/video/7.mp4";

const slides = [
    {
        video: Video_1,
        title: "Together We\nCan Change Lives",
        subtitle:
            "Serving humanity through education, healthcare, Gau Seva and social welfare.",
    },
    {
        video: Video_2,
        title: "Empowering\nCommunities",
        subtitle:
            "Building a better tomorrow with compassion, dedication and service.",
    },
    {
        video: Video_3,
        title: "Protecting\nSanatan Values",
        subtitle:
            "Preserving our heritage while uplifting society through meaningful initiatives.",
    },
    {
        video: Video_4,
        title: "Protecting\nSanatan Values",
        subtitle:
            "Preserving our heritage while uplifting society through meaningful initiatives.",
    },
];

const menu = [
    "Education",
    "Healthcare",
    "Gau Seva",
    "Community",
];

export default function HeroSlider() {
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    return (
        <section className="relative h-screen overflow-hidden">
            <Swiper
                modules={[Autoplay]}
                loop
                speed={1200}
                slidesPerView={1}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative h-screen">

                            {/* Background Video */}
                            <video
                                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[7000ms] ease-linear ${activeIndex === index
                                    ? "scale-110 translate-x-8"
                                    : "scale-100 translate-x-0"
                                    }`} src={slide.video} 
                                    autoPlay
                                     muted 
                                     loop 
                                     />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/45"></div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-transparent"></div>

                            {/* Content */}
                            <div className="relative z-10 max-w-7xl mx-auto h-full px-6 flex items-center">
                                <div className="max-w-3xl">

                                    <span className="inline-block px-5 py-2 rounded-full bg-orange-500/90 text-white font-semibold tracking-widest uppercase">
                                        Sanatanlok Foundation
                                    </span>

                                    <h1
                                        className={`mt-8 text-white font-black leading-none text-6xl lg:text-6xl whitespace-pre-line transition-all duration-1000 delay-300 ${activeIndex === index
                                            ? "opacity-100 translate-x-0"
                                            : "opacity-0 -translate-x-20"
                                            }`}
                                    >
                                        {slide.title}
                                    </h1>

                                    <p
                                        className={`mt-8 text-xl text-gray-200 max-w-xl leading-9 transition-all duration-1000 delay-500 ${activeIndex === index
                                            ? "opacity-100 translate-y-0"
                                            : "opacity-0 translate-y-10"
                                            }`}
                                    >
                                        {slide.subtitle}
                                    </p>

                                    <div className="mt-10 flex gap-5">
                                        <button className="px-8 cursor-pointer py-4 bg-orange-500 hover:bg-orange-600 rounded-xl text-white font-semibold transition">
                                            Donate Now
                                        </button>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            {/* Bottom Progress */}
            <div className="absolute bottom-0 left-0 right-0 z-20">
                <div className="grid grid-cols-4">

                    {menu.map((item, i) => (

                        <button
                            key={i}
                            onClick={() => swiperRef.current.slideToLoop(i)}
                            className={`relative p-5 text-left transition duration-500
                ${activeIndex === i
                                    ? "bg-black/60"
                                    : "bg-black/30 hover:bg-black/40"
                                }`}
                        >

                            <div
                                className={`absolute left-0 top-0 h-1 bg-orange-500 transition-all duration-[6000ms]
                    ${activeIndex === i
                                        ? "w-full"
                                        : "w-0"
                                    }`}
                            />

                            <span className="text-xs text-orange-400">
                                0{i + 1}
                            </span>

                            <h3 className="mt-2 text-sm lg:text-base text-white font-bold uppercase">
                                {item}
                            </h3>

                        </button>

                    ))}

                </div>
            </div>
        </section>
    );
}