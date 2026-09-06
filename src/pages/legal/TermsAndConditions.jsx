import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function TermsAndConditions() {
    return (
        <>
            <Header />

           {/* ================= HERO ================= */}
<section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">

  {/* Unsplash Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2000&q=90')",
    }}
  />

  {/* Clean Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/50" />

  {/* Content */}
  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

    <div className="max-w-2xl text-left">

      {/* Small Label */}
      <div className="mb-2 flex items-center gap-2">
        <span className="h-[2px] w-8 bg-[var(--color-primary)]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary-2)]">
          Legal Information
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
        Terms &{" "}
        <span className="text-[var(--color-primary)]">
          Conditions
        </span>
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
        Please read these Terms & Conditions carefully before using
        Sanatanlok Kalyan Foundation's website, services, membership
        programs, and charitable initiatives.
      </p>

      {/* Accent */}
      <div className="mt-5 flex items-center gap-2">
        <span className="h-[3px] w-10 rounded-full bg-[var(--color-primary)]" />
        <span className="h-[3px] w-3 rounded-full bg-[var(--color-primary-2)]" />
      </div>

    </div>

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

                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
}

export default TermsAndConditions;