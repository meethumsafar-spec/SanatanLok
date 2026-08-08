import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
    FaShieldAlt,
    FaLock,
    FaUserShield,
    FaCookieBite,
    FaEnvelope,
    FaCheckCircle,
} from "react-icons/fa";

function PrivacyPolicy() {
    return (
        <>
            <Header />

            {/* Hero */}
            <section className="relative bg-[var(--color-blue-bg)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-nav)] to-[var(--color-accent)] opacity-95"></div>

                <div className="relative max-w-7xl mx-auto px-5 py-24 text-center text-white">
                    <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm uppercase tracking-[3px]">
                        Privacy & Security
                    </span>

                    <h1 className="text-5xl lg:text-6xl font-extrabold mt-6">
                        Privacy Policy
                    </h1>

                    <p className="max-w-3xl mx-auto mt-6 text-lg leading-8 text-gray-200">
                        Your privacy is important to us. This Privacy Policy explains how
                        Sanatanlok Kalyan Foundation collects, uses, protects, and manages
                        your personal information.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="bg-[#f8fafc] py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid lg:grid-cols-12 gap-8">

                        {/* Left Sidebar */}
                        <aside className="lg:col-span-3">
                            <div className="sticky top-28 bg-white rounded-3xl shadow-lg border border-gray-100 p-6">

                                <h3 className="text-xl font-bold text-[var(--color-nav)] mb-5">
                                    Quick Navigation
                                </h3>

                                <ul className="space-y-4 text-[15px]">
                                    {[
                                        "Information We Collect",
                                        "How We Use Information",
                                        "Cookies Policy",
                                        "Data Protection",
                                        "Third-Party Services",
                                        "Your Rights",
                                        "Policy Updates",
                                        "Contact Us",
                                    ].map((item, i) => (
                                        <li
                                            key={i}
                                            className="group flex items-center gap-3 cursor-pointer text-gray-600 hover:text-[var(--color-primary)] transition"
                                        >
                                            <span className="w-8 h-8 rounded-full bg-[var(--color-primary-3)] text-[var(--color-primary)] flex items-center justify-center font-bold group-hover:bg-[var(--color-primary)] group-hover:text-white transition">
                                                {i + 1}
                                            </span>

                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-10 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-5)] p-5 text-white">

                                    <FaShieldAlt className="text-4xl mb-4" />

                                    <h4 className="font-bold text-xl">
                                        Your Data is Safe
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-white/90">
                                        We are committed to maintaining the confidentiality,
                                        integrity, and security of your personal information.
                                    </p>

                                </div>

                            </div>
                        </aside>

                        {/* Right */}
                        <div className="lg:col-span-9 space-y-8">

                            {[
                                {
                                    icon: <FaUserShield />,
                                    title: "Information We Collect",
                                    text:
                                        "We may collect your name, email address, phone number, postal address, donation details, membership information, and any information voluntarily shared while using our website, participating in events, or contacting our organization.",
                                },

                                {
                                    icon: <FaCheckCircle />,
                                    title: "How We Use Your Information",
                                    list: [
                                        "Manage memberships and volunteer registrations.",
                                        "Process donations securely.",
                                        "Respond to your enquiries.",
                                        "Provide updates about events and activities.",
                                        "Improve our website and services.",
                                        "Maintain financial and legal compliance.",
                                    ],
                                },

                                {
                                    icon: <FaCookieBite />,
                                    title: "Cookies Policy",
                                    text:
                                        "Cookies help us understand visitor behaviour, remember preferences, improve website performance, and enhance your browsing experience. You may disable cookies through your browser settings at any time.",
                                },

                                {
                                    icon: <FaLock />,
                                    title: "Data Protection & Security",
                                    text:
                                        "We use appropriate administrative, technical, and organizational safeguards to protect your information against unauthorized access, disclosure, alteration, or misuse. While we strive to ensure complete security, internet-based transmission cannot be guaranteed to be absolutely secure.",
                                },

                                {
                                    icon: <FaShieldAlt />,
                                    title: "Third-Party Services",
                                    text:
                                        "Our website may use trusted payment gateways, analytics providers, or communication platforms. These third-party providers operate under their own privacy policies and security practices.",
                                },

                                {
                                    icon: <FaUserShield />,
                                    title: "Your Rights",
                                    list: [
                                        "Request access to your personal information.",
                                        "Request corrections or updates.",
                                        "Request deletion where legally applicable.",
                                        "Withdraw consent for communications.",
                                    ],
                                },

                                {
                                    icon: <FaCheckCircle />,
                                    title: "Changes To This Policy",
                                    text:
                                        "This Privacy Policy may be updated periodically to reflect changes in legal requirements or our services. We encourage visitors to review this page regularly to stay informed.",
                                },
                            ].map((section, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-3xl shadow-md hover:shadow-xl border border-gray-100 transition duration-300 p-10"
                                >
                                    <div className="flex items-start gap-5">

                                        <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary-3)] text-[var(--color-primary)] flex items-center justify-center text-2xl shrink-0">
                                            {section.icon}
                                        </div>

                                        <div>

                                            <h2 className="text-3xl font-bold text-[var(--color-nav)]">
                                                {section.title}
                                            </h2>

                                            {section.text && (
                                                <p className="mt-5 text-gray-600 leading-8">
                                                    {section.text}
                                                </p>
                                            )}

                                            {section.list && (
                                                <div className="mt-6 grid md:grid-cols-2 gap-4">
                                                    {section.list.map((item, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-start gap-3 rounded-xl bg-gray-50 p-4"
                                                        >
                                                            <FaCheckCircle className="mt-1 text-[var(--color-primary)]" />

                                                            <span className="text-gray-600 leading-7">
                                                                {item}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                        </div>

                                    </div>
                                </div>
                            ))}

                            {/* Contact Card */}

                            <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--color-nav)] to-[var(--color-accent)] text-white">

                                <div className="p-12">

                                    <div className="flex items-center gap-5">

                                        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">
                                            <FaEnvelope />
                                        </div>

                                        <div>

                                            <h2 className="text-3xl font-bold">
                                                Contact Us
                                            </h2>

                                            <p className="text-white/80 mt-2">
                                                If you have any questions regarding this Privacy Policy,
                                                feel free to contact our team.
                                            </p>

                                        </div>

                                    </div>

                                    <div className="grid md:grid-cols-3 gap-6 mt-10">

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">

                                            <h4 className="font-semibold text-lg">
                                                Email
                                            </h4>

                                            <p className="mt-3 text-white/80">
                                                info@sanatanlok.org
                                            </p>

                                        </div>

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">

                                            <h4 className="font-semibold text-lg">
                                                Phone
                                            </h4>

                                            <p className="mt-3 text-white/80">
                                                +91 XXXXX XXXXX
                                            </p>

                                        </div>

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">

                                            <h4 className="font-semibold text-lg">
                                                Office
                                            </h4>

                                            <p className="mt-3 text-white/80">
                                                Sanatanlok Kalyan Foundation
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
}

export default PrivacyPolicy;