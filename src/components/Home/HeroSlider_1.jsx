import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";

import Video_1 from "../../assets/video/8.mp4";
import Video_2 from "../../assets/video/9.mp4";
import Video_3 from "../../assets/video/5.mp4";
import Video_4 from "../../assets/video/7.mp4";
import { Link } from "react-router-dom";

// const slides = [
//     {
//         video: Video_1,
//         title: "Together We\nCan Change Lives",
//         subtitle:
//             "Serving humanity with compassion through education, healthcare, Gau Seva and community welfare.",
//     },
//     {
//         video: Video_2,
//         title: "Empowering\nCommunities",
//         subtitle:
//             "Creating opportunities, strengthening communities and building a brighter future through selfless service.",
//     },
//     {
//         video: Video_3,
//         title: "Preserving Our\nSanatan Heritage",
//         subtitle:
//             "Protecting our timeless traditions, cultural values and spiritual heritage for generations to come.",
//     },
//     {
//         video: Video_4,
//         title: "Seva With\nPurpose",
//         subtitle:
//             "Turning compassion into action through meaningful initiatives that uplift people, animals and society.",
//     },
// ];


// const menu = [
//     "Lord Jagannath Seva",
//     "Ganga Seva",
//     "Gau Seva",
//     "Community Welfare",
// ];

const slides = [
    {
        video: Video_1,
        title: "आइए मिलकर\nजीवन बदलें",
        subtitle:
            "शिक्षा, स्वास्थ्य सेवा, गौ सेवा और सामुदायिक कल्याण के माध्यम से करुणा एवं सेवा भाव के साथ मानवता की सेवा।",
    },
    {
        video: Video_2,
        title: "समुदायों को\nसशक्त बनाना",
        subtitle:
            "निःस्वार्थ सेवा के माध्यम से अवसरों का निर्माण, समुदायों को सशक्त करना और एक उज्ज्वल भविष्य का निर्माण।",
    },
    {
        video: Video_3,
        title: "अपनी सनातन\nधरोहर का संरक्षण",
        subtitle:
            "आने वाली पीढ़ियों के लिए हमारी सनातन परंपराओं, सांस्कृतिक मूल्यों और आध्यात्मिक विरासत का संरक्षण।",
    },
    {
        video: Video_4,
        title: "उद्देश्यपूर्ण\nसेवा",
        subtitle:
            "सार्थक पहलों के माध्यम से करुणा को सेवा में बदलना, जो लोगों, पशुओं और पूरे समाज के उत्थान में योगदान दें।",
    },
];

const menu = [
    "श्री जगन्नाथ सेवा",
    "गंगा सेवा",
    "गौ सेवा",
    "सामुदायिक कल्याण",
];

export default function HeroSlider() {
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    return (
        <section className="relative h-screen overflow-hidden">
            <Swiper
                modules={[Autoplay]}
                loop
                speed={1200} // Transition speed in milliseconds
                slidesPerView={1}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                autoplay={{
                    delay: 12000, // total delay in milliseconds (5 seconds for video + 1 second for transition)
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

                                    <span className="inline-block px-5 py-2 rounded-full bg-[var(--color-primary)]/90 text-white font-semibold tracking-widest uppercase">
                                        Sanatanlok Foundation
                                    </span>

                                    <h1
                                        className={`mt-8 gotu-regular text-white font-black leading-none text-6xl lg:text-6xl whitespace-pre-line transition-all duration-1000 delay-300 ${activeIndex === index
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
                                        <Link to="/donation" className="px-8 cursor-pointer py-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] rounded-xl text-white font-semibold transition">
                                            Donate Now
                                        </Link>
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
                                className={`absolute left-0 top-0 h-1 bg-[var(--color-primary)] transition-all duration-[6000ms]
                    ${activeIndex === i
                                        ? "w-full"
                                        : "w-0"
                                    }`}
                            />

                            <span className="text-xs text-[var(--color-primary-2)]">
                                0{i + 1}
                            </span>

                            <h3 className="hidden sm:block mt-2 text-sm lg:text-base text-white font-bold uppercase">
    {item}
</h3>

                        </button>

                    ))}

                </div>
            </div>
        </section>
    );
}