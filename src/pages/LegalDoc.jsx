import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "../utils/axios";
import {
  FaFilePdf,
  FaDownload,
  FaEye,
  FaCalendarAlt,
  FaArrowDown,
  FaExclamationCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";


/* =========================================================
   Skeleton Card
========================================================= */
function LegalDocSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden animate-pulse">

      {/* Top */}
      <div className="bg-gray-200 p-8 flex justify-center">
        <div className="w-24 h-24 rounded-full bg-gray-300" />
      </div>

      {/* Body */}
      <div className="p-7">

        <div className="w-24 h-6 bg-gray-200 rounded-full" />

        <div className="w-4/5 h-7 bg-gray-200 rounded mt-5" />

        <div className="flex items-center gap-3 mt-5">
          <div className="w-4 h-4 bg-gray-200 rounded" />
          <div className="w-32 h-4 bg-gray-200 rounded" />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-8">
          <div className="h-12 bg-gray-200 rounded-xl" />
          <div className="h-12 bg-gray-200 rounded-xl" />
        </div>

      </div>
    </div>
  );
}


/* =========================================================
   Format Date
========================================================= */
const formatDate = (date) => {
  if (!date) return "N/A";

  try {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "N/A";
  }
};


/* =========================================================
   Format Category
========================================================= */
const formatCategory = (tag) => {
  if (!tag) return "Legal";

  return tag
    .split(" ")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
};


/* =========================================================
   Main Component
========================================================= */
function LegalDoc() {

  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [totalDocuments, setTotalDocuments] = useState(0);

  const limit = 6;


  /* =========================================================
     Fetch Documents
  ========================================================= */
  const fetchDocuments = async (pageNumber = 1, loadMore = false) => {

    try {

      if (loadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await axios.get(
        `/doc?page=${pageNumber}&limit=${limit}`
      );

      if (response.data?.success) {

        const result = response.data.data;

        const newDocuments = result?.documents || [];

        const pagination = result?.pagination || {};

        if (loadMore) {

          setDocuments((previous) => [
            ...previous,
            ...newDocuments,
          ]);

        } else {

          setDocuments(newDocuments);

        }

        setPage(pagination.page || pageNumber);

        setTotalPages(pagination.pages || 1);

        setTotalDocuments(
          pagination.total || newDocuments.length
        );

      } else {

        if (!loadMore) {
          setDocuments([]);
        }

        setError(
          response.data?.message ||
          "Unable to load legal documents."
        );
      }

    } catch (err) {

      console.error("Legal Documents API Error:", err);

      if (!loadMore) {
        setDocuments([]);
      }

      setError(
        err?.response?.data?.message ||
        "Unable to load legal documents. Please try again."
      );

    } finally {

      setLoading(false);
      setLoadingMore(false);

    }
  };


  /* =========================================================
     Initial Load
  ========================================================= */
  useEffect(() => {
    fetchDocuments(1, false);
  }, []);


  /* =========================================================
     Load More
  ========================================================= */
  const handleLoadMore = () => {

    if (
      loadingMore ||
      page >= totalPages
    ) {
      return;
    }

    fetchDocuments(page + 1, true);
  };


  return (
    <>
      <Header />


      {/* =====================================================
    Hero
====================================================== */}
      <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        {/* Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#063b27]/95 via-[#07552f]/80 to-[#07552f]/35" />

        {/* Bhagwa Glow */}
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E87518]/15 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">

            {/* Small Label */}
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#E87518]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F28C28]">
                Legal Documents
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
              SF Legal{" "}
              <span className="text-[#E87518]">
                Documents
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
              Transparency is one of our core values. Browse and download our
              registration certificates, statutory approvals, tax exemption
              certificates, and other important legal documents.
            </p>

            {/* Bhagwa Accent */}
            <div className="mt-5 flex items-center gap-2">
              <span className="h-[3px] w-12 rounded-full bg-[#E87518]" />
              <span className="h-[3px] w-3 rounded-full bg-[#F28C28]" />
            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          Documents
      ====================================================== */}
      <section className="py-20 bg-[var(--color-blue-bg)]">

        <div className="max-w-7xl mx-auto px-5">


          {/* =================================================
              Loading Skeleton
          ================================================= */}
          {loading && (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

              {Array.from({ length: 6 }).map((_, index) => (
                <LegalDocSkeleton key={index} />
              ))}

            </div>

          )}


          {/* =================================================
              Error
          ================================================= */}
          {!loading && error && (

            <div className="min-h-[350px] flex items-center justify-center">

              <div className="text-center">

                <div className="w-16 h-16 mx-auto rounded-full bg-red-100 text-red-500 flex items-center justify-center text-2xl">

                  <FaExclamationCircle />

                </div>

                <h3 className="mt-5 text-2xl font-bold text-gray-800">

                  Unable to Load Documents

                </h3>

                <p className="mt-3 text-gray-500 max-w-md mx-auto">

                  {error}

                </p>

                <button
                  type="button"
                  onClick={() => fetchDocuments(1, false)}
                  className="mt-6 px-7 py-3 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold transition"
                >
                  Try Again
                </button>

              </div>

            </div>

          )}


          {/* =================================================
              Empty State
          ================================================= */}
          {!loading &&
            !error &&
            documents.length === 0 && (

              <div className="min-h-[350px] flex items-center justify-center">

                <div className="text-center">

                  <div className="w-20 h-20 mx-auto rounded-full bg-orange-100 flex items-center justify-center">

                    <FaFilePdf className="text-4xl text-[var(--color-primary)]" />

                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-gray-700">

                    No Legal Documents

                  </h3>

                  <p className="mt-3 text-gray-500">

                    Legal documents will appear here once they
                    are published.

                  </p>

                </div>

              </div>

            )}


          {/* =================================================
              Documents Grid
          ====================================================== */}
          {!loading &&
            !error &&
            documents.length > 0 && (

              <>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                  {documents.map((doc) => (

                    <div
                      key={doc._id}
                      className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                    >

                      {/* ---------------------------------------
                          Top
                      ---------------------------------------- */}
                      <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] p-8 flex justify-center">

                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">

                          <FaFilePdf className="text-red-600 text-5xl" />

                        </div>

                      </div>


                      {/* ---------------------------------------
                          Body
                      ---------------------------------------- */}
                      <div className="p-7">

                        {/* Category */}
                        <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-[var(--color-primary-2)] text-xs font-semibold">

                          {formatCategory(doc.tag)}

                        </span>


                        {/* Title */}
                        <h3 className="text-2xl font-bold text-[#0c4b2f] mt-4 group-hover:text-[var(--color-primary)] transition">

                          {doc.title ||
                            doc.fileName ||
                            formatCategory(doc.tag) +
                            " Document"}

                        </h3>


                        {/* Date */}
                        <div className="flex items-center gap-3 mt-5 text-gray-500">

                          <FaCalendarAlt className="text-[var(--color-primary)]" />

                          <span>
                            {formatDate(
                              doc.publishedAt ||
                              doc.createdAt
                            )}
                          </span>

                        </div>


                        {/* Version */}
                        {doc.version && (
                          <div className="mt-3 text-sm text-gray-400">

                            Version {doc.version}

                          </div>
                        )}


                        {/* -------------------------------------
                            Actions
                        -------------------------------------- */}
                        <div className="grid grid-cols-2 gap-3 mt-8">

                          {/* View */}
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-[#0c4b2f] hover:bg-[#093823] text-white py-3 rounded-xl font-semibold transition-all duration-300"
                          >

                            <FaEye />

                            View

                          </a>


                          {/* Download */}
                          <a
                            href={doc.url}
                            download={doc.fileName || true}
                            className="flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white py-3 rounded-xl font-semibold transition-all duration-300"
                          >

                            <FaDownload />

                            Download

                          </a>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>


                {/* =================================================
                    Load More
                ================================================== */}
                {page < totalPages && (

                  <div className="flex justify-center mt-14">

                    <button
                      type="button"
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                      className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#0c4b2f] hover:bg-[#093823] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >

                      {loadingMore ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                          Loading...

                        </>
                      ) : (
                        <>
                          Load More

                          <FaArrowDown className="group-hover:translate-y-1 transition-transform" />

                        </>
                      )}

                    </button>

                  </div>

                )}


                {/* Document Count */}
                {totalDocuments > 0 && (

                  <div className="text-center mt-6 text-sm text-gray-500">

                    Showing{" "}

                    <span className="font-semibold text-[#0c4b2f]">
                      {documents.length}
                    </span>

                    {" "}of{" "}

                    <span className="font-semibold text-[#0c4b2f]">
                      {totalDocuments}
                    </span>

                    {" "}documents

                  </div>

                )}

              </>

            )}


          {/* =================================================
              Notice
          ====================================================== */}
          {!loading &&
            !error &&
            documents.length > 0 && (

              <div className="mt-20 bg-white rounded-3xl shadow-lg border-l-8 border-[var(--color-primary)] p-8">

                <h3 className="text-2xl font-bold text-[#0c4b2f] mb-4">

                  Transparency & Compliance

                </h3>

                <p className="text-gray-600 leading-8">

                  SF is committed to maintaining complete
                  transparency in its operations. All legal
                  registrations, statutory approvals, and
                  compliance documents are made available for
                  public reference. If you require any additional
                  legal or financial information, please contact
                  our administration team.

                </p>

              </div>

            )}

        </div>

      </section>


      <Footer />
    </>
  );
}

export default LegalDoc;