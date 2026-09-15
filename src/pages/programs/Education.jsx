import React from "react";
import {
    FaGraduationCap,
    FaBookOpen,
    FaChalkboardTeacher,
    FaLaptop,
    FaHandsHelping,
    FaArrowRight,
} from "react-icons/fa";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import EducationProgramImg from "../../assets/education-program.jpeg";
import { Link } from "react-router-dom";

const programs = [
    {
        icon: <FaGraduationCap />,
        title: "Scholarship Assistance",
        desc: "Supporting deserving students with financial aid to continue their education without barriers.",
    },
    {
        icon: <FaBookOpen />,
        title: "Free Study Material",
        desc: "Providing books, notebooks, stationery, and learning resources to underprivileged children.",
    },
    {
        icon: <FaChalkboardTeacher />,
        title: "Skill Development",
        desc: "Conducting workshops, personality development sessions, and vocational training for youth.",
    },
    {
        icon: <FaLaptop />,
        title: "Digital Learning",
        desc: "Promoting computer education and digital literacy to prepare students for the modern world.",
    },
    {
        icon: <FaHandsHelping />,
        title: "Community Education",
        desc: "Organizing awareness campaigns and educational programs in rural and underserved communities.",
    },
    {
        icon: <FaGraduationCap />,
        title: "Career Guidance",
        desc: "Helping students choose the right academic and career path through expert mentoring.",
    },
];

function Education() {
    return (
        <>
            <Header />

            {/* ================= HERO SECTION ================= */}
            <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">
                {/* Unsplash Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=90')",
                    }}
                />

                {/* Green Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#063b27]/95 via-[#07552f]/75 to-[#07552f]/30" />

                {/* Subtle Bhagwa Glow */}
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E87518]/15 blur-3xl" />

                {/* Content */}
                <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                    <div className="max-w-2xl text-left">

                        {/* Heading */}
                        <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
                            Education for{" "}
                            <span className="text-[#E87518]">
                                A Better Tomorrow
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
                            Education is the strongest foundation for social transformation.
                            Sanatan Lok Kalyan Foundation is committed to ensuring that every
                            child receives quality education, equal opportunities, and the skills
                            required for a brighter future.
                        </p>

                        {/* Bhagwa Accent */}
                        <div className="mt-5 flex items-center gap-2">
                            <span className="h-[3px] w-12 rounded-full bg-[#E87518]" />
                            <span className="h-[3px] w-3 rounded-full bg-[#F28C28]" />
                        </div>

                    </div>
                </div>
            </section>

            {/* About */}
            <section className="py-8 bg-[var(--color-blue-bg)] border-b-8 border-[var(--color-primary)]">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
                    <div>
                        <span className="text-[var(--color-primary)] font-semibold uppercase tracking-wider">
                            Our Vision
                        </span>

                        <h2 className="text-4xl font-bold mt-3 text-[var(--color-text-dark)]">
                            Empowering Lives Through Education
                        </h2>

                        <div className="w-20 h-1 bg-[var(--color-primary)] mt-5 rounded-full"></div>

                        <p className="mt-8 text-gray-600 leading-8">
                            We believe education is the most powerful tool for breaking the
                            cycle of poverty and creating sustainable communities. Our
                            initiatives focus on providing access to quality learning,
                            scholarships, digital education, and skill development programs.
                        </p>

                        <p className="mt-5 text-gray-600 leading-8">
                            Through partnerships with educators, volunteers, and supporters,
                            we strive to inspire young minds, encourage lifelong learning, and
                            nurture responsible citizens who contribute positively to society.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                            {/* Primary Action: Donate */}
                            <Link
                                to="/donation"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-[var(--color-primary)]/20 active:scale-[0.98]"
                            >
                                Donate Now
                            </Link>

                            {/* Secondary Action: Learn More */}
                            <button
                                type="button"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all duration-300 px-8 py-4 rounded-full font-semibold active:scale-[0.98]"
                            >
                                Learn More
                                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </button>
                            </div>
                    </div>

                    <div>
                        <div className="rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src={EducationProgramImg}
                                alt="Education"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Programs */}
            <section className="py-8 bg-[var(--color-blue-bg)]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[var(--color-primary)] uppercase font-semibold tracking-wider">
                            What We Do
                        </span>

                        <h2 className="text-4xl font-bold mt-3 text-[var(--color-text-dark)]">
                            Our Educational Initiatives
                        </h2>

                        <p className="max-w-2xl mx-auto text-gray-600 mt-5 leading-8">
                            We run impactful education programs that empower children and
                            youth with knowledge, confidence, and opportunities for a brighter
                            future.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {programs.map((item, index) => (
                            <div
                                key={index}
                                className="group relative bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden"
                            >
                                <div className="h-2 bg-gradient-to-r from-[var(--color-primary)] to-orange-300"></div>

                                <div className="p-8">
                                    <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary)] text-white flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4 text-[var(--color-text-dark)]">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-7">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact */}
            <section className="py-8 bg-[var(--color-primary)] text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-10 text-center">
                        <div>
                            <h3 className="text-5xl font-black">500+</h3>
                            <p className="mt-3 text-lg">Students Supported</p>
                        </div>

                        <div>
                            <h3 className="text-5xl font-black">50+</h3>
                            <p className="mt-3 text-lg">Scholarships Awarded</p>
                        </div>

                        <div>
                            <h3 className="text-5xl font-black">20+</h3>
                            <p className="mt-3 text-lg">Training Programs</p>
                        </div>

                        <div>
                            <h3 className="text-5xl font-black">100+</h3>
                            <p className="mt-3 text-lg">Volunteers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[var(--color-blue-bg)]">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                        {/* Orange Top Border */}
                        <div className="h-2 bg-gradient-to-r from-[var(--color-primary)] to-orange-300"></div>

                        <div className="p-10 md:p-14 text-center">

                            <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-[var(--color-primary)] font-semibold">
                                Support Our Mission
                            </span>

                            <h2 className="mt-6 text-4xl font-bold text-[var(--color-text-dark)]">
                                Help Us Build a Better Future Through Education
                            </h2>

                            <p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-8">
                                Your support enables us to provide scholarships, books, digital learning,
                                skill development, and educational opportunities to children who need
                                them most.
                            </p>

                            <div className="mt-10 flex justify-center gap-5 flex-wrap">
                                <Link to="/donation" className="px-8 py-4 rounded-xl bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition">
                                    Donate Now
                                </Link>

                                <Link to="/contact-us" className="px-8 py-4 rounded-xl border border-gray-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition">
                                    Contact Us
                                </Link>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
}

export default Education;