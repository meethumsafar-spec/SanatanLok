import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaPlay } from "react-icons/fa";
import axios from "../utils/axios";

/* ---------------------------------
   YouTube ID Extractor
---------------------------------- */
const getYoutubeId = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    // youtu.be/VIDEO_ID
    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.replace("/", "");
    }

    // youtube.com/watch?v=VIDEO_ID
    const watchId = parsedUrl.searchParams.get("v");

    if (watchId) {
      return watchId;
    }

    // youtube.com/live/VIDEO_ID
    const liveMatch = parsedUrl.pathname.match(/\/live\/([^/]+)/);

    if (liveMatch) {
      return liveMatch[1];
    }

    // youtube.com/embed/VIDEO_ID
    const embedMatch = parsedUrl.pathname.match(/\/embed\/([^/]+)/);

    if (embedMatch) {
      return embedMatch[1];
    }

    return "";
  } catch (error) {
    console.error("Invalid YouTube URL:", url);
    return "";
  }
};


/* ---------------------------------
   Skeleton Card
---------------------------------- */
function VideoSkeleton() {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-white shadow-lg">
      <div className="relative overflow-hidden rounded-t-3xl">

        {/* Video Skeleton */}
        <div className="w-full h-64 bg-gray-200 animate-pulse" />

        {/* Badge Skeleton */}
        <div className="absolute top-4 left-4 w-28 h-7 rounded-full bg-gray-300 animate-pulse" />

        {/* Play Skeleton */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-gray-300 animate-pulse" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-6">
        <div className="w-3/4 h-6 bg-gray-200 rounded animate-pulse" />

        <div className="mt-4 space-y-2">
          <div className="w-full h-3 bg-gray-200 rounded animate-pulse" />
          <div className="w-11/12 h-3 bg-gray-200 rounded animate-pulse" />
          <div className="w-2/3 h-3 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}


/* ---------------------------------
   Main Component
---------------------------------- */
function OurVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ---------------------------------
     Fetch Videos
  ---------------------------------- */
  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/our-videos");

      if (response.data?.success) {
        setVideos(response.data.data || []);
      } else {
        setVideos([]);
        setError(
          response.data?.message || "Unable to fetch videos."
        );
      }
    } catch (err) {
      console.error("Videos API Error:", err);

      setVideos([]);

      setError(
        err?.response?.data?.message ||
          "Unable to load videos. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  /* ---------------------------------
     Initial API Call
  ---------------------------------- */
  useEffect(() => {
    fetchVideos();
  }, []);


  return (
    <>
      <Header />

      <section className="relative py-20 bg-gradient-to-b from-orange-50 via-white to-white overflow-hidden">

        {/* Background Blur */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-300/20 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300/20 rounded-full blur-[120px]" />


        <div className="relative max-w-7xl mx-auto px-5">

          {/* ---------------------------------
      Heading
---------------------------------- */}
<div className="mb-10 text-left sm:mb-12">

  {/* Small Label */}
  <div className="mb-2 flex items-center gap-2">
    <span className="h-[2px] w-8 bg-[#E87518]" />

    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E87518]">
      Video Gallery
    </span>
  </div>

  {/* Heading */}
  <h2 className="text-2xl font-extrabold leading-tight text-[#07552f] sm:text-3xl lg:text-4xl">
    Our{" "}
    <span className="text-[#E87518]">
      Videos
    </span>
  </h2>

  {/* Description */}
  <p className="mt-3 max-w-2xl text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
    Explore inspiring moments from our events, seva activities,
    cultural programs and spiritual journeys.
  </p>

  {/* Bhagwa Accent */}
  <div className="mt-4 flex items-center gap-2">
    <span className="h-[3px] w-10 rounded-full bg-[#E87518]" />
    <span className="h-[3px] w-3 rounded-full bg-[#F28C28]" />
  </div>

</div>


          {/* ---------------------------------
              Loading Skeleton
          ---------------------------------- */}
          {loading && (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <VideoSkeleton key={index} />
              ))}
            </div>
          )}


          {/* ---------------------------------
              Error
          ---------------------------------- */}
          {!loading && error && (
            <div className="min-h-[350px] flex items-center justify-center">

              <div className="text-center">

                <div className="mx-auto w-16 h-16 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-2xl font-bold">
                  !
                </div>

                <h3 className="mt-5 text-2xl font-bold text-gray-800">
                  Unable to Load Videos
                </h3>

                <p className="mt-3 text-gray-500 max-w-md mx-auto">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchVideos}
                  className="mt-6 px-7 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition-all duration-300 hover:-translate-y-1"
                >
                  Try Again
                </button>

              </div>

            </div>
          )}


          {/* ---------------------------------
              Empty State
          ---------------------------------- */}
          {!loading && !error && videos.length === 0 && (
            <div className="min-h-[350px] flex items-center justify-center">

              <div className="text-center">

                <div className="text-6xl mb-5">
                  🎥
                </div>

                <h3 className="text-2xl font-bold text-gray-700">
                  No Videos Available
                </h3>

                <p className="mt-3 text-gray-500">
                  Videos will appear here once they are published.
                </p>

              </div>

            </div>
          )}


          {/* ---------------------------------
              Videos
          ---------------------------------- */}
          {!loading && !error && videos.length > 0 && (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

              {videos.map((video) => {

                const videoId = getYoutubeId(video.youtubeUrl);

                return (
                  <div
                    key={video._id}
                    className="group relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
                  >

                    {/* Gradient Border */}
                    <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-br from-[var(--color-primary-2)] via-[var(--color-primary)] to-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition duration-500" />


                    <div className="relative bg-white rounded-3xl overflow-hidden">

                      {/* ---------------------------------
                          YouTube Video
                      ---------------------------------- */}
                      <div className="relative overflow-hidden">

                        {videoId ? (
                          <iframe
                            className="w-full h-64 group-hover:scale-105 transition duration-700"
                            src={`https://www.youtube.com/embed/${videoId}`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        ) : (
                          <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                            <p className="text-gray-500">
                              Invalid video URL
                            </p>
                          </div>
                        )}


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


                      {/* ---------------------------------
                          Content
                      ---------------------------------- */}
                      <div className="p-6">

                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-[var(--color-primary)] transition">

                          {video.title}

                        </h3>


                        <p className="mt-3 text-gray-500 text-sm leading-6">

                          {video.description ||
                            "Watch inspiring stories and highlights from our initiatives, events, and community service."}

                        </p>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default OurVideos;