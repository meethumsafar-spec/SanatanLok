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

            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-[#0c4b2f] to-[#163f73] py-24 overflow-hidden border-b-8 border-[var(--color-primary)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_45%)]" />

                <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
                    <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold tracking-wide mb-5">
                        OUR PROGRAMS
                    </span>

                    <h1 className="text-4xl md:text-6xl font-black mb-6">
                        Education for
                        <span className="block text-yellow-300">A Better Tomorrow</span>
                    </h1>

                    <p className="max-w-3xl mx-auto text-lg text-white/90 leading-8">
                        Education is the strongest foundation for social transformation.
                        Sanatan Lok Kalyan Foundation is committed to ensuring that every
                        child receives quality education, equal opportunities, and the
                        skills required for a brighter future.
                    </p>
                </div>
            </section>

            {/* About */}
            <section className="py-20 bg-[var(--color-blue-bg)] border-b-8 border-[var(--color-primary)]">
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

                        <button className="mt-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-3">
                            Learn More
                            <FaArrowRight />
                        </button>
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
            <section className="py-20 bg-[var(--color-blue-bg)]">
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
            <section className="py-20 bg-[var(--color-primary)] text-white">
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