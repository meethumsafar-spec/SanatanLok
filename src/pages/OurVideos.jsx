import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaPlay } from "react-icons/fa";

function OurVideos() {
  const videos = [
    {
      id: "1yiQ5NPgCyA",
      title: "Sanatanlok Foundation Event",
    },
    {
      id: "-jt4gkBqVxo",
      title: "Seva Activities",
    },
    {
      id: "oHjjJsQiImY",
      title: "Spiritual Journey",
    },
    {
      id: "wJlHmuKrFRA",
      title: "Temple Celebration",
    },
    {
      id: "yEtExv14huA",
      title: "Cultural Program",
    },
    {
      id: "QmNp3VhT3tA",
      title: "Community Service",
    },
  ];

  return (
    <>
      <Header />

      <section className="relative py-20 bg-gradient-to-b from-orange-50 via-white to-white overflow-hidden">
        {/* Background Blur */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-300/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300/20 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-5">

          {/* Heading */}
          <div className="text-center mb-16">
            <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-[var(--color-primary-2)] font-semibold tracking-wide">
              VIDEO GALLERY
            </span>

            <h2 className="mt-5 text-5xl font-extrabold text-[#0c4b2f]">
              Our <span className="text-[var(--color-primary)]">Videos</span>
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-gray-600 text-lg">
              Explore inspiring moments from our events, seva activities,
              cultural programs and spiritual journeys.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" />
            </div>
          </div>

          {/* Videos */}
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                {/* Gradient Border */}
                <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-br from-[var(--color-primary-2)] via-[var(--color-primary)] to-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition duration-500"></div>

                <div className="relative bg-white rounded-3xl overflow-hidden">

                  {/* Video */}
                  <div className="relative overflow-hidden">
                    <iframe
                      className="w-full h-64 group-hover:scale-105 transition duration-700"
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      allowFullScreen
                    ></iframe>

                    {/* Play Icon */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 transition">
                        <FaPlay className="text-white text-3xl ml-1" />
                      </div>
                    </div>

                    {/* Top Badge */}
                    <div className="absolute top-4 left-4 bg-[#0c4b2f] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                      SANATANLOK
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-[var(--color-primary)] transition">
                      {video.title}
                    </h3>

                    <p className="mt-3 text-gray-500 text-sm leading-6">
                      Watch inspiring stories and highlights from our initiatives,
                      events, and community service.
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default OurVideos;