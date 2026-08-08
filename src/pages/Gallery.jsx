import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaExpandAlt } from "react-icons/fa";

import Image_1 from "../assets/gallery/1.jpeg";
import Image_2 from "../assets/gallery/2.jpeg";
import Image_3 from "../assets/gallery/3.jpeg";
import Image_4 from "../assets/gallery/4.jpeg";
import Image_5 from "../assets/gallery/5.jpeg";
import Image_6 from "../assets/gallery/6.jpeg";
import Image_7 from "../assets/gallery/7.jpeg";
import Image_8 from "../assets/gallery/8.jpeg";
import Image_9 from "../assets/gallery/9.jpeg";

function Gallery() {
  const images = [
    Image_1,
    Image_2,
    Image_3,
    Image_4,
    Image_5,
    Image_6,
    Image_7,
    Image_8,
    Image_9,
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
            <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-[var(--color-primary-2)] font-semibold tracking-wider">
              PHOTO GALLERY
            </span>

            <h2 className="mt-5 text-5xl font-extrabold text-[#0c4b2f]">
              Our <span className="text-[var(--color-primary)]">Gallery</span>
            </h2>

            <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse into our spiritual gatherings, seva initiatives,
              awareness campaigns, and memorable moments.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" />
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
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-primary-2)] via-[var(--color-primary)] to-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition duration-500"></div>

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