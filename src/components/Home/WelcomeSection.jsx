import { FaHandsHelping } from "react-icons/fa";

const values = [
    {
        icon: <FaHandsHelping />,
        title: "SEVA",
        desc: "Serving humanity with compassion, dedication, and selfless action.",
    },
    {
        icon: <FaHandsHelping />,
        title: "DHARMA",
        desc: "Preserving and promoting the timeless values of Sanatan Dharma.",
    },
    {
        icon: <FaHandsHelping />,
        title: "GAU SEVA",
        desc: "Promoting the protection, care, and welfare of cows with compassion and responsibility.",
    },
    {
        icon: <FaHandsHelping />,
        title: "SANSKAR",
        desc: "Inspiring future generations through culture, ethics, and spiritual values.",
    },
];

export default function WelcomeSection() {
    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-5">
                {/* Heading */}

                <div className="text-center">
                    <h2 className="text-4xl lg:text-6xl font-extrabold text-black leading-tight">
                        Welcome to Sanatanlok Kalyan Foundation
                    </h2>

                    {/* Divider */}

                    <div className="flex justify-center items-center mt-5 mb-8">
                        <div className="w-16 h-[2px] bg-gray-500"></div>
                        <div className="w-16 h-[5px] bg-orange-500 mx-2 rounded-full"></div>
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

                <div className="mt-20 flex flex-wrap justify-center gap-6">
                    {values.map((item, index) => (
                        <div
                            key={index}
                            className="relative w-[220px] min-h-[120px] bg-white rounded-2xl shadow-sm
             px-5 pt-8 pb-4
             flex flex-col items-center text-center
             transition-all duration-300
             hover:-translate-y-1 hover:shadow-lg overflow-visible"
                        >
                            {/* Decorative Top Border */}
                            <div
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-[4px] rounded-full"
                                style={{
                                    background:
                                        "radial-gradient(ellipse at center, #f97316 0%, #f97316 30%, rgba(249,115,22,.9) 45%, rgba(249,115,22,.5) 65%, transparent 100%)",
                                }}
                            />

                            {/* Icon */}
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 w-14 h-14 rounded-full bg-gradient-to-b from-[#ffb347] to-[#ff6a00] border-[3px] border-white shadow-lg flex items-center justify-center text-white text-2xl">
                                {item.icon}
                            </div>

                            {/* Title */}
                            <h3 className="mt-3 text-[17px] font-extrabold text-black">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-2 text-[12px] leading-5 text-gray-700">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}