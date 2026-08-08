import {
    FaHandsHelping,
    FaOm,
    FaYoast,
    FaPrayingHands,
} from "react-icons/fa";
import { SiHappycow } from "react-icons/si";

const values = [
    {
        icon: <FaHandsHelping />,
        title: "SEVA",
        desc: "Serving humanity with compassion, dedication, and selfless action.",
    },
    {
        icon: <FaOm />,
        title: "DHARMA",
        desc: "Preserving and promoting the timeless values of Sanatan Dharma.",
    },
    {
        icon: <SiHappycow />,
        title: "GAU SEVA",
        desc: "Protection, care and welfare of cows with love and responsibility.",
    },
    {
        icon: <FaPrayingHands />,
        title: "SANSKAR",
        desc: "Inspiring future generations through ethics, culture and spirituality.",
    },
];

export default function WelcomeSection() {
    return (
        <section className="bg-[var(--color-blue-bg)] py-20">
            <div className="max-w-7xl mx-auto px-5">
                {/* Heading */}

                <div className="text-center">
                    <h2 className="text-4xl lg:text-6xl font-extrabold text-black leading-tight">
                        Welcome to Sanatanlok Kalyan Foundation
                    </h2>

                    {/* Divider */}

                    <div className="flex justify-center items-center mt-5 mb-8 gap-0">
                        <div className="w-16 h-[2px] bg-gray-500"></div>
                        <div className="w-16 h-[5px] bg-[var(--color-primary)] rounded-full"></div>
                        <div className="w-16 h-[2px] bg-gray-500"></div>
                    </div>

                    {/* Description */}

                    <p
                        className="max-w-5xl mx-auto text-[18px] leading-9 text-[#222]"
                        style={{ fontFamily: "Georgia" }}
                    >
                        At Sanatanlok Kalyan Foundation, we believe that true devotion is
                        expressed through selfless service. Inspired by the timeless
                        principles of Sanatan Dharma, we work to uplift communities through
                        healthcare, education, Gau Seva, environmental conservation, and
                        humanitarian initiatives, creating a compassionate and stronger
                        Bharat for generations to come.
                    </p>
                </div>

                {/* Cards */}

                <div className="relative mt-24">

                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute left-10 top-20 w-60 h-60 rounded-full bg-[var(--color-primary-3)] blur-3xl opacity-30"></div>
                        <div className="absolute right-10 bottom-0 w-72 h-72 rounded-full bg-[var(--color-primary-3)] blur-3xl opacity-30"></div>
                    </div>

                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 relative z-10">

                        {values.map((item, index) => (

                            <div
                                key={index}
                                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
                            >

                                {/* animated background */}
                                <div className="absolute left-0 bottom-0 w-full h-0 bg-gradient-to-t from-[var(--color-primary-3)] to-transparent group-hover:h-full transition-all duration-500"></div>

                                {/* top gradient */}
                                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary-4)] to-[var(--color-primary-5)]"></div>

                                <div className="relative z-10 p-8">

                                    {/* glow */}
                                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-[var(--color-primary)] opacity-20 blur-xl"></div>

                                    <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-b from-[var(--color-primary-6)] to-[var(--color-primary-5)] text-white flex items-center justify-center text-4xl shadow-xl transition duration-500 group-hover:rotate-12 group-hover:scale-110">

                                        {item.icon}

                                    </div>

                                    <h3 className="mt-8 text-2xl font-black text-[var(--color-nav)]">

                                        {item.title}

                                    </h3>

                                    <p className="mt-5 text-gray-600 leading-8 text-[15px]">

                                        {item.desc}

                                    </p>

                                    <button className="mt-8 text-[var(--color-primary)] font-bold flex items-center gap-2 group-hover:gap-4 transition-all">

                                        Learn More →

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </div>
        </section>
    );
}