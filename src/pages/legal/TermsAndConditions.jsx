import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function TermsAndConditions() {
    return (
        <>
            <Header />

            {/* Hero */}
            <section className="relative bg-[var(--color-blue-bg)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-nav)] to-[var(--color-accent)]"></div>

                <div className="relative max-w-7xl mx-auto px-5 py-24 text-center text-white">

                    <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm uppercase tracking-[3px]">
                        Legal Information
                    </span>

                    <h1 className="text-5xl lg:text-6xl font-extrabold mt-6">
                        Terms & Conditions
                    </h1>

                    <p className="max-w-3xl mx-auto mt-6 text-lg leading-8 text-white/80">
                        Please read these Terms & Conditions carefully before using
                        Sanatanlok Kalyan Foundation's website, services, membership
                        programs, and charitable initiatives.
                    </p>

                </div>
            </section>

            {/* Content */}
            <section className="bg-[#f8fafc] py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid lg:grid-cols-12 gap-8">

                        {/* Sidebar */}
                        <aside className="lg:col-span-3">
                            <div className="sticky top-28 bg-white rounded-3xl shadow-lg border border-gray-100 p-6">

                                <h3 className="text-xl font-bold text-[var(--color-nav)]">
                                    Contents
                                </h3>

                                <div className="mt-6 space-y-3">

                                    {[
                                        "Acceptance of Terms",
                                        "Use of Website",
                                        "Donations",
                                        "Membership",
                                        "Intellectual Property",
                                        "Limitation of Liability",
                                        "Changes",
                                        "Contact",
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3 rounded-xl p-3 hover:bg-[var(--color-primary-3)] transition cursor-pointer"
                                        >
                                            <span className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm font-bold">
                                                {index + 1}
                                            </span>

                                            <span className="text-gray-700 text-sm">
                                                {item}
                                            </span>
                                        </div>
                                    ))}

                                </div>

                                <div className="mt-8 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-5)] p-6 text-white">

                                    <h4 className="text-xl font-bold">
                                        Terms & Conditions
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-white/90">
                                        Please read these terms carefully before using our website or participating in our initiatives.
                                    </p>

                                </div>

                            </div>
                        </aside>

                        {/* Main */}
                        <div className="lg:col-span-9 space-y-8">

                            {[
                                {
                                    title: "Acceptance of Terms",
                                    body:
                                        "By accessing or using the Sanatanlok Kalyan Foundation website, you agree to comply with these Terms and Conditions. If you do not agree, please discontinue use of the website.",
                                },
                                {
                                    title: "Use of Website",
                                    body:
                                        "The content provided on this website is intended for informational and charitable purposes. Users must not misuse, copy, or exploit any content without prior written permission.",
                                },
                                {
                                    title: "Donations",
                                    body:
                                        "All donations made through our website are voluntary and support charitable initiatives. Donations are processed securely through trusted payment providers. Refunds, if applicable, are subject to our refund policy.",
                                },
                                {
                                    title: "Membership",
                                    body:
                                        "Members are expected to uphold the values of Sanatanlok Kalyan Foundation and participate responsibly in activities. The Foundation reserves the right to suspend or terminate membership in case of misuse or violation of policies.",
                                },
                                {
                                    title: "Intellectual Property",
                                    body:
                                        "All logos, graphics, images, publications, documents, and website content are the intellectual property of Sanatanlok Kalyan Foundation and may not be reproduced without written permission.",
                                },
                                {
                                    title: "Limitation of Liability",
                                    body:
                                        "While we strive to keep all information accurate and up to date, the Foundation shall not be held responsible for any direct, indirect, or consequential loss arising from the use of this website.",
                                },
                                {
                                    title: "Changes to Terms",
                                    body:
                                        "These Terms & Conditions may be updated periodically. Continued use of the website after revisions constitutes acceptance of the updated terms.",
                                },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition p-10"
                                >

                                    <div className="flex items-center gap-5">

                                        <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary-3)] text-[var(--color-primary)] text-2xl font-bold flex items-center justify-center">
                                            {index + 1}
                                        </div>

                                        <div>

                                            <h2 className="text-3xl font-bold text-[var(--color-nav)]">
                                                {item.title}
                                            </h2>

                                            <p className="mt-5 text-gray-600 leading-8">
                                                {item.body}
                                            </p>

                                        </div>

                                    </div>

                                </div>
                            ))}

                            {/* Contact */}

                            <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--color-nav)] to-[var(--color-accent)] text-white">

                                <div className="p-12">

                                    <h2 className="text-4xl font-bold">
                                        Need Assistance?
                                    </h2>

                                    <p className="mt-4 text-white/80 leading-8">
                                        If you have any questions regarding these Terms & Conditions,
                                        please contact us and our team will be happy to assist you.
                                    </p>

                                    <div className="grid md:grid-cols-3 gap-6 mt-10">

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                            <h4 className="font-bold">Email</h4>
                                            <p className="mt-2 text-white/80">
                                                info@sanatanlok.org
                                            </p>
                                        </div>

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                            <h4 className="font-bold">Phone</h4>
                                            <p className="mt-2 text-white/80">
                                                +91 XXXXX XXXXX
                                            </p>
                                        </div>

                                        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                            <h4 className="font-bold">Office</h4>
                                            <p className="mt-2 text-white/80">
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

export default TermsAndConditions;