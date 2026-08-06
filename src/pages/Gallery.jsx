import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaExpandAlt } from "react-icons/fa";

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
  ];

  return (
    <>
      <Header />

      <section className="relative py-20 bg-gradient-to-b from-orange-50 via-white to-white overflow-hidden">
        {/* Background */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-300/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300/20 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-5">
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold tracking-wider">
              PHOTO GALLERY
            </span>

            <h2 className="mt-5 text-5xl font-extrabold text-[#0c4b2f]">
              Our <span className="text-orange-500">Gallery</span>
            </h2>

            <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse into our spiritual gatherings, seva initiatives,
              awareness campaigns, and memorable moments.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-[#0c4b2f]" />
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white p-2 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                {/* Gradient Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-400 via-orange-500 to-[#0c4b2f] opacity-0 group-hover:opacity-100 transition duration-500"></div>

                <div className="relative rounded-[22px] overflow-hidden bg-white">
                  <img
                    src={`${image}?auto=format&fit=crop&w=900&q=80`}
                    alt="Gallery"
                    className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-white font-bold text-xl">
                          Event {index + 1}
                        </h3>
                        <p className="text-gray-200 text-sm mt-1">
                          Sanatanlok Foundation
                        </p>
                      </div>

                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                        <FaExpandAlt />
                      </div>
                    </div>
                  </div>

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-[#0c4b2f] text-white text-xs px-4 py-2 rounded-full font-semibold shadow-lg">
                    SANATANLOK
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

export default Gallery;