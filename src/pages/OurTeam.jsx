import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

function OurTeam() {
  const teamMembers = [
    {
      id: 1,
      name: "Vijay Pandita",
      designation: "Founder & President",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
      about:
        "Dedicated to preserving Sanatan values through social service, education, and community welfare.",
    },
    {
      id: 2,
      name: "Pradeep Negi",
      designation: "Vice President",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80",
      about:
        "Leading social initiatives with a vision of empowering communities and serving humanity.",
    },
    {
      id: 3,
      name: "Rahul Sharma",
      designation: "General Secretary",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=700&q=80",
      about:
        "Managing foundation activities, volunteers, and organizational development.",
    },
    {
      id: 4,
      name: "Neha Verma",
      designation: "Treasurer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
      about:
        "Ensuring financial transparency and responsible management of donations.",
    },
    {
      id: 5,
      name: "Amit Kumar",
      designation: "Campaign Coordinator",
      image:
        "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=700&q=80",
      about:
        "Planning and executing fundraising, awareness, and community outreach campaigns.",
    },
    {
      id: 6,
      name: "Priya Sharma",
      designation: "Volunteer Coordinator",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=80",
      about:
        "Building strong volunteer networks and organizing impactful social initiatives.",
    },
  ];

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#0c4b2f] to-[#163f73] py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_45%)]"></div>

        <div className="relative max-w-7xl mx-auto px-5 text-center text-white">
          <span className="inline-block px-5 py-2 rounded-full bg-[var(--color-primary)] font-semibold tracking-widest">
            OUR TEAM
          </span>

          <h1 className="mt-6 text-5xl font-extrabold">
            Meet The <span className="text-[var(--color-primary-2)]">Leadership Team</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-200 leading-8">
            Behind every successful mission is a dedicated team. Meet the people
            who are working tirelessly to serve society, preserve Sanatan
            values, and create lasting positive change.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-b from-orange-50 via-white to-white">
        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0c4b2f]">
              Our Dedicated Team
            </h2>

            <div className="w-28 h-1.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] mx-auto rounded-full mt-5"></div>

            <p className="mt-5 max-w-2xl mx-auto text-gray-600">
              Passionate professionals and volunteers committed to making a
              meaningful impact.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-96 object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                  {/* Social Icons */}
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 transition duration-500">
                    {[FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope].map(
                      (Icon, index) => (
                        <button
                          key={index}
                          className="w-11 h-11 rounded-full bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition flex items-center justify-center shadow-lg"
                        >
                          <Icon />
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-7 text-center">
                  <h3 className="text-2xl font-bold text-[#0c4b2f] group-hover:text-[var(--color-primary)] transition">
                    {member.name}
                  </h3>

                  <p className="text-[var(--color-primary)] font-semibold mt-2">
                    {member.designation}
                  </p>

                  <p className="mt-5 text-gray-600 leading-7">
                    {member.about}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Join Team CTA */}
          <div className="mt-20 bg-gradient-to-r from-[#0c4b2f] to-[#163f73] rounded-[32px] p-12 text-center text-white">
            <h2 className="text-4xl font-bold">
              Become A Part Of Our Mission
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-gray-200 leading-8">
              Join our team of dedicated volunteers and professionals working
              towards education, healthcare, Gau Seva, disaster relief, and
              preserving Sanatan culture.
            </p>

            <button className="mt-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] px-10 py-4 rounded-xl font-semibold text-lg transition">
              Join Our Team
            </button>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default OurTeam;