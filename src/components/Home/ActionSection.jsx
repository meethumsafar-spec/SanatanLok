import {
    FaDonate,
    FaHandHoldingHeart,
    FaUsers,
    FaUserCheck,
} from "react-icons/fa";
import "../../assets/font/fonts.css";

const cards = [
    {
        icon: <FaDonate />,
        title: "Donate",
        heading: "Support Dharma Through\nSelfless Service",
        desc: "Your contribution empowers initiatives in healthcare, education, environmental conservation, animal welfare, disaster relief, and spiritual awareness across Bharat.",
        btn: "DONATE",
    },
    {
        icon: <FaHandHoldingHeart />,
        title: "Fundraising Campaigns",
        heading: "Be the Reason\nSomeone Smiles",
        desc: "Your generosity fuels life-changing campaigns that bring hope, dignity, and opportunity to those who need it most.",
        btn: "View Campaigns",
    },
    {
        icon: <FaUsers />,
        title: "Member Registration",
        heading: "Be a Part of\nSomething Greater",
        desc: "Become a part of our growing family of volunteers, supporters, and change makers committed to selfless service and nation building.",
        btn: "Registration Now",
    },
    {
        icon: <FaUserCheck />,
        title: "Member Verification",
        heading: "Verify\nYour Membership",
        desc: "Confirm your membership details and stay connected with the SanatanLok Kalyan Foundation community.",
        btn: "View Member",
    },
];

export default function ActionSection() {
    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-5">
                {/* Heading */}

                <div className="text-center mb-16">
                    <h2 className="text-5xl lg:text-6xl font-extrabold text-black main-font">
                        Take Action In One Click
                    </h2>

                    <div className="flex justify-center items-center mt-5 gap-0">
                        <div className="w-16 h-[2px] bg-gray-500"></div>
                        <div className="w-16 h-[5px] bg-orange-500 mx-0 rounded-full"></div>
                        <div className="w-16 h-[2px] bg-gray-500"></div>
                    </div>
                </div>

                {/* Cards */}

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10 justify-items-center">
                    {cards.map((item, index) => (
                        <div
                            key={index}
                            className="group relative w-[285px] h-[365px] overflow-hidden rounded-xl
                 border border-gray-200 bg-white
                 shadow-lg hover:shadow-2xl
                 transition-all duration-500"
                        >
                            {/* Animated Background */}
                            <div
                                className="absolute inset-0 origin-bottom scale-y-0
                   bg-gradient-to-t from-[#ff7a00] via-[#ff9f43] to-[#ffd8b0]
                   transition-transform duration-700 ease-in-out
                   group-hover:scale-y-100"
                            ></div>

                            {/* Top Ribbon */}
                            <div className="relative z-10 h-[28px] overflow-hidden">
                                <div className="absolute inset-x-0 top-0 h-[22px] bg-gradient-to-b from-[#ff7a00] via-[#ffb56f] to-transparent"></div>
                            </div>

                            {/* Content */}
                            <div className="relative z-10 px-5 pt-2 pb-8 h-[calc(100%-28px)] flex flex-col items-center text-center">
                                {/* Icon */}
                                <div
                                    className="w-12 h-12 rounded-full
                     bg-gradient-to-b from-[#ffa43d] to-[#ff6900]
                     shadow-md flex items-center justify-center
                     text-white text-lg
                     transition-all duration-500
                     group-hover:bg-white group-hover:text-white-500"
                                >
                                    {item.icon}
                                </div>

                                {/* Title */}
                                <h4 className="mt-4 text-[15px] font-semibold text-[#5a0d0d] transition-colors duration-500 group-hover:text-white">
                                    {item.title}
                                </h4>

                                {/* Divider */}
                                <div className="flex justify-center items-center mt-3 mb-4 transition-all duration-500">
                                    <div className="w-12 h-[2px] bg-gray-500 group-hover:bg-white"></div>
                                    <div className="w-16 h-[4px] bg-orange-500 group-hover:bg-white"></div>
                                    <div className="w-12 h-[2px] bg-gray-500 group-hover:bg-white"></div>
                                </div>

                                {/* Heading */}
                                <h3
                                    className="text-[18px] leading-6 text-[#2a1d16] whitespace-pre-line transition-colors duration-500 group-hover:text-white"
                                    style={{ fontFamily: "Georgia" }}
                                >
                                    {item.heading}
                                </h3>

                                {/* Description */}
                                <p className="mt-4 text-[10px] leading-[14px] text-gray-700 px-2 min-h-[72px] transition-colors duration-500 group-hover:text-white/90">
                                    {item.desc}
                                </p>

                                {/* Button */}
                                <button
                                    className="mt-auto mb-2 cursor-pointer
                     bg-orange-500 text-white
                     text-[12px] font-semibold
                     px-5 py-[6px] rounded shadow
                     transition-all duration-500
                     group-hover:bg-white
                     group-hover:text-orange-500"
                                >
                                    {item.btn}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}