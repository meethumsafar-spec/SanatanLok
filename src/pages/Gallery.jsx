import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaExpandAlt } from "react-icons/fa";
import axios from "../utils/axios";

function GallerySkeleton() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-lg"
        >
          <div className="relative rounded-[22px] overflow-hidden bg-gray-200 animate-pulse">
            <div className="w-full h-72 bg-gray-200" />

            <div className="absolute top-4 left-4 w-28 h-7 rounded-full bg-gray-300" />
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
            <div>
              <div className="h-5 w-28 bg-gray-300 rounded animate-pulse" />
              <div className="h-3 w-40 bg-gray-200 rounded mt-2 animate-pulse" />
            </div>

            <div className="w-12 h-12 rounded-full bg-gray-300 animate-pulse" />
          </div>
        </div>
      ))}
    </>
  );
}

function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchGallery = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/gallery");

      if (response.data?.success) {
        setImages(response.data.data || []);
      } else {
        setImages([]);
        setError(response.data?.message || "Failed to fetch gallery.");
      }
    } catch (err) {
      console.error("Gallery API Error:", err);

      setError(
        err?.response?.data?.message ||
          "Unable to load gallery. Please try again."
      );

      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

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
              Our{" "}
              <span className="text-[var(--color-primary)]">
                Gallery
              </span>
            </h2>

            <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse into our spiritual gatherings, seva initiatives,
              awareness campaigns, and memorable moments.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" />
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <GallerySkeleton />
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="min-h-[300px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-2xl mb-4">
                !
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Unable to Load Gallery
              </h3>

              <p className="mt-2 text-gray-500 max-w-md">
                {error}
              </p>

              <button
                onClick={fetchGallery}
                className="mt-6 px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && images.length === 0 && (
            <div className="min-h-[300px] flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-700">
                  No Gallery Images
                </h3>

                <p className="mt-2 text-gray-500">
                  Gallery images will appear here once they are uploaded.
                </p>
              </div>
            </div>
          )}

          {/* Gallery Grid */}
          {!loading && !error && images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {images.map((item, index) => (
                <div
                  key={item._id || index}
                  className="group relative overflow-hidden rounded-3xl bg-white p-2 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
                >
                  {/* Gradient Border */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-primary-2)] via-[var(--color-primary)] to-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition duration-500" />

                  <div className="relative rounded-[22px] overflow-hidden bg-white">
                    {/* Image */}
                    <img
                      src={item.imageUrl}
                      alt={item.title || `Gallery Image ${index + 1}`}
                      loading="lazy"
                      className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-6">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-white font-bold text-xl">
                            {item.title || `Event ${index + 1}`}
                          </h3>

                          <p className="text-gray-200 text-sm mt-1">
                            {item.description ||
                              "Sanatanlok Foundation"}
                          </p>
                        </div>

                        <div className="w-12 h-12 shrink-0 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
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
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Gallery;