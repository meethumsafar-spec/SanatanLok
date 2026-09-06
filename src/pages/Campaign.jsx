import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FaCalendarAlt,
  FaHandHoldingHeart,
  FaArrowRight,
  FaBullhorn,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import axios from "../utils/axios";
import {
  getRemainingDaysText,
  truncateText,
} from "../utils/helper";

function Campaign() {
  const [filter, setFilter] = useState("All");
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [error, setError] = useState("");

  /* =====================================================
      FILTERED CAMPAIGNS
  ====================================================== */

  const filteredCampaigns =
    filter === "All"
      ? campaigns
      : campaigns.filter(
        (item) =>
          item?.status?.toLowerCase() ===
          filter?.toLowerCase()
      );

  /* =====================================================
      FETCH CAMPAIGNS
  ====================================================== */

  const fetchCampaigns = async (
    pageNumber = 1,
    filterValue = activeFilter,
    loadMore = false
  ) => {
    try {
      if (loadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      setError("");

      let url = `/campaign?page=${pageNumber}&limit=6`;

      if (filterValue && filterValue !== "all") {
        url += `&status=${encodeURIComponent(filterValue)}`;
      }

      const response = await axios.get(url);

      if (response.data?.success) {
        const result = response.data?.data;

        const newCampaigns = result?.campaigns || [];
        const pagination = result?.pagination || {};

        if (loadMore) {
          setCampaigns((prev) => [
            ...prev,
            ...newCampaigns,
          ]);
        } else {
          setCampaigns(newCampaigns);
        }

        setPage(
          pagination.page || pageNumber
        );

        setTotalPages(
          pagination.totalPages ||
          pagination.pages ||
          1
        );
      } else {
        setCampaigns([]);

        setError(
          response.data?.message ||
          "Unable to load campaigns."
        );
      }
    } catch (err) {
      console.error(
        "Campaign fetch error:",
        err
      );

      setError(
        err?.response?.data?.message ||
        "Unable to load campaigns."
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  /* =====================================================
      INITIAL LOAD
  ====================================================== */

  useEffect(() => {
    fetchCampaigns(
      1,
      activeFilter,
      false
    );
  }, []);

  /* =====================================================
      FILTER CHANGE
  ====================================================== */

  const handleFilterChange = (
    selectedFilter
  ) => {
    setFilter(selectedFilter);

    const newFilter =
      selectedFilter.toLowerCase();

    setActiveFilter(newFilter);
    setPage(1);

    fetchCampaigns(
      1,
      newFilter,
      false
    );
  };

  /* =====================================================
      RENDER
  ====================================================== */

  return (
    <>
      <Header />

      {/* =====================================================
    HERO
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

        {/* Clean Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/75 to-[#0F172A]/45" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          <div className="max-w-2xl text-left">

            {/* Small Label */}
            <div className="mb-2 flex items-center gap-2">

              <span className="h-[2px] w-8 bg-[var(--color-primary)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary-2)]">
                Fundraising Campaigns
              </span>

            </div>

            {/* Heading */}
            <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
              Support Our{" "}
              <span className="text-[var(--color-primary)]">
                Fundraising Campaigns
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
              Every contribution helps us serve society through
              education, healthcare, Gau Seva, food distribution,
              temple restoration, and disaster relief.
            </p>

            {/* Accent */}
            <div className="mt-5 flex items-center gap-2">
              <span className="h-[3px] w-10 rounded-full bg-[var(--color-primary)]" />
              <span className="h-[3px] w-3 rounded-full bg-[var(--color-primary-2)]" />
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CAMPAIGNS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#fffaf5] py-12 sm:py-14 lg:py-16">

        {/* Background Decorations */}
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#f26c0c]/10 blur-[110px]" />

        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#ff9f43]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          {/* =====================================================
              FILTERS
          ====================================================== */}

          <div className="mb-10 flex flex-wrap items-center justify-start gap-2 sm:gap-3">

            {["All", "Active", "Completed"].map(
              (item) => {

                const isActive =
                  activeFilter?.toLowerCase() ===
                  item?.toLowerCase();

                return (
                  <Link
                    key={item}
                    to={`?status=${item.toLowerCase()}`}
                    onClick={() =>
                      handleFilterChange(item)
                    }
                    className={`
                      inline-flex
                      cursor-pointer
                      items-center
                      justify-center
                      rounded-lg
                      border
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      transition-all
                      duration-300
                      ${isActive
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-md shadow-orange-500/20"
                        : "border-gray-200 bg-white text-gray-600 hover:border-[var(--color-primary)] hover:bg-orange-50 hover:text-[var(--color-primary)]"
                      }
                    `}
                  >
                    {item}
                  </Link>
                );
              }
            )}

          </div>


          {/* =====================================================
              ERROR
          ====================================================== */}

          {!loading && error && (
            <div className="mb-10 rounded-2xl border border-red-100 bg-white px-6 py-12 text-center shadow-sm">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-500">
                !
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                Unable to Load Campaigns
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  fetchCampaigns(
                    1,
                    activeFilter,
                    false
                  )
                }
                className="mt-5 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
              >
                Try Again
              </button>

            </div>
          )}


          {/* =====================================================
              LOADING
          ====================================================== */}

          {loading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {Array.from({
                length: 6,
              }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-white shadow-md"
                >

                  <div className="h-56 animate-pulse bg-gray-200" />

                  <div className="space-y-4 p-5">

                    <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />

                    <div className="h-3 w-full animate-pulse rounded bg-gray-200" />

                    <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200" />

                    <div className="h-3 w-full animate-pulse rounded bg-gray-200" />

                    <div className="h-2 w-full animate-pulse rounded-full bg-gray-200" />

                    <div className="flex gap-3">

                      <div className="h-10 flex-1 animate-pulse rounded-lg bg-gray-200" />

                      <div className="h-10 w-12 animate-pulse rounded-lg bg-gray-200" />

                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}


          {/* =====================================================
              CAMPAIGN CARDS
          ====================================================== */}

          {!loading &&
            !error &&
            filteredCampaigns.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {filteredCampaigns.map(
                  (campaign) => {

                    const raised =
                      Number(
                        campaign?.raised || 0
                      );

                    const goal =
                      Number(
                        campaign?.fundraisingGoal ||
                        campaign?.goal ||
                        0
                      );

                    const progress =
                      goal > 0
                        ? Math.min(
                          (raised / goal) * 100,
                          100
                        )
                        : 0;

                    const campaignStatus =
                      campaign?.status?.toLowerCase();

                    return (
                      <div
                        key={
                          campaign?._id ||
                          campaign?.id
                        }
                        className="
                          group
                          relative
                          overflow-hidden
                          rounded-2xl
                          bg-white
                          shadow-md
                          transition-all
                          duration-500
                          hover:-translate-y-1
                          hover:shadow-xl
                        "
                      >

                        {/* Top Accent */}
                        <div className="absolute left-0 right-0 top-0 z-10 h-1 bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-2)]" />


                        {/* =====================================================
                            IMAGE
                        ====================================================== */}

                        <div className="relative h-56 overflow-hidden">

                          <img
                            src={
                              campaign?.heroImage?.url
                            }
                            alt={
                              campaign?.title ||
                              "Campaign"
                            }
                            className="
                              h-full
                              w-full
                              object-cover
                              transition
                              duration-700
                              group-hover:scale-105
                            "
                          />

                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />


                          {/* Status */}
                          <span
                            className={`
                              absolute
                              left-4
                              top-4
                              rounded-md
                              px-3
                              py-1.5
                              text-[10px]
                              font-bold
                              uppercase
                              tracking-wider
                              shadow-sm
                              ${campaignStatus ===
                                "active"
                                ? "bg-[var(--color-primary)] text-white"
                                : "bg-[var(--color-dark)] text-white"
                              }
                            `}
                          >
                            {campaign?.status}
                          </span>


                          {/* Icon */}
                          <div className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-sm text-white shadow-lg">
                            <FaBullhorn />
                          </div>

                        </div>


                        {/* =====================================================
                            CONTENT
                        ====================================================== */}

                        <div className="p-5">

                          {/* Title */}
                          <h3 className="line-clamp-2 text-xl font-bold leading-tight text-[var(--color-ink)] transition duration-300 group-hover:text-[var(--color-primary)]">
                            {campaign?.title}
                          </h3>


                          {/* Description */}
                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
                            {truncateText(
                              campaign?.description
                            )}
                          </p>


                          {/* =====================================================
                              PROGRESS
                          ====================================================== */}

                          <div className="mt-5">

                            <div className="mb-2 flex items-center justify-between text-xs font-semibold">

                              <span className="text-[var(--color-ink)]">
                                ₹
                                {raised.toLocaleString(
                                  "en-IN"
                                )}{" "}
                                Raised
                              </span>

                              <span className="text-[var(--color-primary)]">
                                {Math.round(
                                  progress
                                )}
                                %
                              </span>

                            </div>


                            {/* Progress Bar */}
                            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">

                              <div
                                className="
                                  h-full
                                  rounded-full
                                  bg-gradient-to-r
                                  from-[var(--color-primary-dark)]
                                  to-[var(--color-primary-bright)]
                                  transition-all
                                  duration-700
                                "
                                style={{
                                  width: `${progress}%`,
                                }}
                              />

                            </div>


                            {/* Goal */}
                            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">

                              <span>
                                Goal ₹
                                {goal.toLocaleString(
                                  "en-IN"
                                )}
                              </span>

                              {campaignStatus ===
                                "active" ? (
                                <span className="font-medium text-[var(--color-primary)]">
                                  {getRemainingDaysText(
                                    campaign?.endDate
                                  )}
                                </span>
                              ) : (
                                <span className="font-semibold text-[var(--color-primary)]">
                                  Completed
                                </span>
                              )}

                            </div>

                          </div>


                          {/* =====================================================
                              CAMPAIGN INFO
                          ====================================================== */}

                          <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-500">

                            <FaCalendarAlt className="shrink-0 text-[var(--color-primary)]" />

                            <span>
                              {campaignStatus ===
                                "active"
                                ? `Ends in ${getRemainingDaysText(
                                  campaign?.endDate
                                )}`
                                : "Campaign Successfully Completed"}
                            </span>

                          </div>


                          {/* =====================================================
                              ACTION BUTTONS
                          ====================================================== */}

                          <div className="mt-5 flex gap-2">

                            {/* Donate */}
                            <Link
                              to={`/donation?campaign=${campaign?._id ||
                                campaign?.id
                                }`}
                              className="
                                flex
                                flex-1
                                cursor-pointer
                                items-center
                                justify-center
                                gap-2
                                rounded-lg
                                bg-[var(--color-primary)]
                                px-4
                                py-3
                                text-sm
                                font-semibold
                                text-white
                                transition-all
                                duration-300
                                hover:bg-[var(--color-primary-dark)]
                                hover:shadow-md
                              "
                            >
                              <FaHandHoldingHeart />

                              Donate Now
                            </Link>


                            {/* Details */}
                            <Link
                              to={`/campaigns/${campaign?._id ||
                                campaign?.id
                                }`}
                              className="
                                flex
                                h-11
                                w-11
                                cursor-pointer
                                items-center
                                justify-center
                                rounded-lg
                                border
                                border-[var(--color-primary)]
                                text-[var(--color-primary)]
                                transition-all
                                duration-300
                                hover:bg-[var(--color-primary)]
                                hover:text-white
                              "
                              aria-label="View campaign details"
                            >
                              <FaArrowRight />
                            </Link>

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>
            )}


          {/* =====================================================
              EMPTY STATE
          ====================================================== */}

          {!loading &&
            !error &&
            filteredCampaigns.length === 0 && (
              <div className="flex min-h-[280px] items-center justify-center rounded-2xl bg-white px-6 text-center shadow-sm">

                <div>

                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-[var(--color-primary)]">
                    <FaBullhorn />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--color-ink)]">
                    No Campaigns Available
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    There are currently no campaigns
                    available for this category.
                  </p>

                </div>

              </div>
            )}


          {/* =====================================================
              LOAD MORE
          ====================================================== */}

          {!loading &&
            !error &&
            page < totalPages && (
              <div className="mt-10 flex justify-center">

                <button
                  type="button"
                  onClick={() =>
                    fetchCampaigns(
                      page + 1,
                      activeFilter,
                      true
                    )
                  }
                  disabled={loadingMore}
                  className="
                    inline-flex
                    min-w-[140px]
                    cursor-pointer
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-[var(--color-primary)]
                    bg-[var(--color-primary)]
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[var(--color-primary-dark)]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >

                  {loadingMore ? (
                    <span className="flex items-center gap-2">

                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                      Loading...

                    </span>
                  ) : (
                    "Load More"
                  )}

                </button>

              </div>
            )}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Campaign;