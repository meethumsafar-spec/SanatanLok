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
          className="relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-md"
        >
          <div className="relative overflow-hidden rounded-[18px] bg-gray-200">
            <div className="h-64 w-full animate-pulse bg-gray-200 sm:h-72" />

            <div className="absolute left-4 top-4 h-6 w-24 animate-pulse rounded-full bg-gray-300" />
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
        setError(
          response.data?.message || "Failed to fetch gallery."
        );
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

      {/* ================= GALLERY SECTION ================= */}
      <section className="relative overflow-hidden bg-[#fffaf5] py-12 sm:py-14 lg:py-16">

        {/* Background Decoration */}
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#E87518]/10 blur-[110px]" />

        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#07552f]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          {/* ================= HEADING ================= */}
          <div className="mb-10 text-left sm:mb-12">

            {/* Small Label */}
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#E87518]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E87518]">
                Photo Gallery
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-extrabold leading-tight text-[#07552f] sm:text-3xl lg:text-4xl">
              Moments of{" "}
              <span className="text-[#E87518]">
                Seva &amp; Service
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-2xl text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
              A glimpse into our spiritual gatherings, seva initiatives,
              awareness campaigns, community programs, and memorable moments
              from our journey.
            </p>

            {/* Bhagwa Accent */}
            <div className="mt-4 flex items-center gap-2">
              <span className="h-[3px] w-10 rounded-full bg-[#E87518]" />
              <span className="h-[3px] w-3 rounded-full bg-[#F28C28]" />
            </div>
          </div>

          {/* ================= LOADING ================= */}
          {loading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <GallerySkeleton />
            </div>
          )}

          {/* ================= ERROR ================= */}
          {!loading && error && (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-500">
                !
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                Unable to Load Gallery
              </h3>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                {error}
              </p>

              <button
                onClick={fetchGallery}
                className="mt-5 rounded-lg bg-[#07552f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#063b27]"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ================= EMPTY ================= */}
          {!loading && !error && images.length === 0 && (
            <div className="flex min-h-[280px] items-center justify-center">
              <div className="text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E87518]/10 text-[#E87518]">
                  <FaExpandAlt />
                </div>

                <h3 className="text-xl font-bold text-gray-700">
                  No Gallery Images
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Gallery images will appear here once they are uploaded.
                </p>

              </div>
            </div>
          )}

          {/* ================= GALLERY GRID ================= */}
          {!loading && !error && images.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((item, index) => (
                <div
                  key={item._id || index}
                  className="group relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-md transition-all duration-500 hover:shadow-xl"
                >
                  {/* Bhagwa Border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#E87518] via-[#07552f] to-[#E87518] opacity-0 transition duration-500 group-hover:opacity-100" />

                  <div className="relative overflow-hidden rounded-[18px] bg-white">

                    {/* Image */}
                    <img
                      src={item.imageUrl}
                      alt={
                        item.title ||
                        `Gallery Image ${index + 1}`
                      }
                      loading="lazy"
                      className="h-64 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-72"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">

                      <div className="flex items-end justify-between gap-4">

                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold text-white">
                            {item.title ||
                              `Event ${index + 1}`}
                          </h3>

                          <p className="mt-1 line-clamp-2 text-xs text-white/75">
                            {item.description ||
                              "SanatanLok Foundation"}
                          </p>
                        </div>

                        {/* Expand Icon */}
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#E87518]/90 text-sm text-white backdrop-blur-md transition duration-300 group-hover:scale-105">
                          <FaExpandAlt />
                        </div>

                      </div>
                    </div>

                    {/* SanatanLok Label */}
                    <div className="absolute left-3 top-3 rounded-full bg-[#07552f]/95 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white shadow-md backdrop-blur-sm">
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