import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaCalendarAlt,
  FaHandHoldingHeart,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "../utils/axios"
import { getRemainingDaysText, truncateText } from "../utils/helper";

function Campaign() {
  const [filter, setFilter] = useState("All");
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [error, setError] = useState("");


  const filteredCampaigns =
    filter === "All"
      ? campaigns
      : campaigns.filter((item) => item.status === filter);

  const fetchCampaigns = async (
    pageNumber = 1,
    filter = activeFilter,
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

      // Keep your existing filter
      if (filter && filter !== "all") {
        url += `&status=${encodeURIComponent(filter)}`;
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

        setPage(pagination.page || pageNumber);

        setTotalPages(
          pagination.totalPages ||
          pagination.pages ||
          1
        );
      }
    } catch (err) {
      console.error("Campaign fetch error:", err);

      setError(
        err?.response?.data?.message ||
        "Unable to load campaigns."
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchCampaigns(1, activeFilter, false);
  }, []);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setPage(1);

    fetchCampaigns(
      1,
      filter,
      false
    );
  };

  return (
    <>
      <Header />

      <section className="relative py-20 bg-[var(--color-blue-bg)] overflow-hidden">
        {/* Background Blur */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-300/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-green-300/20 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-5">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-[var(--color-primary-2)] font-semibold tracking-wide">
              FUNDRAISING CAMPAIGNS
            </span>

            <h2 className="mt-5 text-5xl font-extrabold text-[#0c4b2f]">
              Support Our{" "}
              <span className="text-[var(--color-primary)]">Fundraising Campaigns</span>
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
              Every contribution helps us serve society through education,
              healthcare, Gau Seva, food distribution, temple restoration, and
              disaster relief. Together we can create a meaningful impact.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" />
            </div>
          </div>

          {/* Filter */}
          <div className="flex justify-center gap-4 flex-wrap mb-14">
            {["All", "Active", "Completed"].map((item) => (
              <Link
                key={item}
                to={`?status=${item?.toLowerCase()}`}
                onClick={() => handleFilterChange(item)}
                className={`px-8 py-3 cursor-pointer rounded-full font-semibold transition-all duration-300 ${activeFilter?.toLowerCase() === item?.toLowerCase()
                    ? "bg-[var(--color-primary)] text-white shadow-lg"
                    : "bg-white border border-gray-200 hover:bg-orange-50"
                  }`}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Cards */}
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredCampaigns.map((campaign) => {
              const progress = Math.min(
                (campaign?.raised / campaign?.goal) * 100,
                100
              );

              return (
                <div
                  key={campaign.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-500"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={campaign?.heroImage?.url}
                      alt={campaign?.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                    />

                    <span
                      className={`absolute top-5 left-5 px-4 py-2 rounded-full text-xs font-bold ${campaign.status === "Active"
                          ? "bg-green-600 text-white"
                          : "bg-gray-800 text-white"
                        }`}
                    >
                      {campaign?.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition">
                      {campaign?.title}
                    </h3>

                    <p className="mt-3 text-gray-600 leading-7 text-sm text-justify">
                      {truncateText(campaign?.description)}
                    </p>

                    {/* Progress */}
                    <div className="mt-6">
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span>
                          ₹{campaign?.raised?.toLocaleString()} Raised
                        </span>
                        <span>0%</span>
                      </div>

                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-green-600"
                          style={{ width: `${progress ?? 0}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between mt-3 text-sm text-gray-600">
                        <span>
                          Goal ₹{campaign?.fundraisingGoal?.toLocaleString()}
                        </span>

                        {campaign.status == "active" ? (
                          <span>{getRemainingDaysText(campaign?.endDate)}</span>
                        ) : (
                          <span className="text-green-600 font-semibold">
                            Completed
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="mt-6 flex items-center gap-3 text-gray-600">
                      <FaCalendarAlt className="text-[var(--color-primary)]" />
                      <span>
                        {campaign?.status === "active"
                          ? `Ends in ${getRemainingDaysText(campaign?.endDate)}`
                          : "Campaign Successfully Completed"}
                      </span>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex gap-3">
                      <Link
                        to={`/donation?campaign=${campaign?._id || campaign?.id}`}
                        className="flex-1 py-3 cursor-pointer rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-semibold hover:from-[var(--color-accent)] hover:to-[var(--color-accent)] transition flex items-center justify-center gap-2"
                      >
                        <FaHandHoldingHeart />
                        Donate Now
                      </Link>

                      <Link
                        to={`/campaigns/${campaign._id || campaign.id}`}
                        className="w-14 rounded-xl border cursor-pointer border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition flex items-center justify-center"
                      >
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCampaigns.length === 0 && (
            <div className="text-center py-20 text-2xl text-gray-500">
              No campaigns available.
            </div>
          )}

          {!loading && page < totalPages && (
            <div className="flex justify-center mt-10">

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
                className="px-8 py-3 rounded-xl bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition disabled:opacity-60"
              >
                {loadingMore ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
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