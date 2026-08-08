import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaCalendarAlt,
  FaHandHoldingHeart,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Campaign() {
  const [filter, setFilter] = useState("All");

  const campaigns = [
    {
      id: 1,
      title: "Education For Every Child",
      status: "Active",
      goal: 1000000,
      raised: 650000,
      daysLeft: 18,
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
      description:
        "Help underprivileged children receive quality education, books, uniforms, and scholarships.",
    },
    {
      id: 2,
      title: "Medical Aid For Families",
      status: "Active",
      goal: 750000,
      raised: 420000,
      daysLeft: 10,
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
      description:
        "Support free medical camps, medicines, surgeries, and healthcare for needy families.",
    },
    {
      id: 3,
      title: "Food Distribution Drive",
      status: "Completed",
      goal: 500000,
      raised: 500000,
      daysLeft: 0,
      image:
        "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
      description:
        "Providing nutritious meals to poor and homeless people across different regions.",
    },
    {
      id: 4,
      title: "Gau Seva Campaign",
      status: "Active",
      goal: 600000,
      raised: 320000,
      daysLeft: 14,
      image:
        "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=900&q=80",
      description:
        "Support cow shelters by providing food, medical care, and better living facilities.",
    },
    {
      id: 5,
      title: "Temple Renovation",
      status: "Completed",
      goal: 850000,
      raised: 850000,
      daysLeft: 0,
      image:
        "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=900&q=80",
      description:
        "Restoration and preservation of ancient temples and cultural heritage sites.",
    },
    {
      id: 6,
      title: "Disaster Relief Fund",
      status: "Active",
      goal: 1500000,
      raised: 980000,
      daysLeft: 7,
      image:
        "https://images.unsplash.com/photo-1469571486292-b53601020f4e?auto=format&fit=crop&w=900&q=80",
      description:
        "Providing emergency food, shelter, medicines, and rehabilitation during natural disasters.",
    },
  ];

  const filteredCampaigns =
    filter === "All"
      ? campaigns
      : campaigns.filter((item) => item.status === filter);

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
                onClick={() => setFilter(item)}
                className={`px-8 py-3 cursor-pointer rounded-full font-semibold transition-all duration-300 ${
                  filter === item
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
                (campaign.raised / campaign.goal) * 100,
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
                      src={campaign.image}
                      alt={campaign.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                    />

                    <span
                      className={`absolute top-5 left-5 px-4 py-2 rounded-full text-xs font-bold ${
                        campaign.status === "Active"
                          ? "bg-green-600 text-white"
                          : "bg-gray-800 text-white"
                      }`}
                    >
                      {campaign.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition">
                      {campaign.title}
                    </h3>

                    <p className="mt-3 text-gray-600 leading-7 text-sm">
                      {campaign.description}
                    </p>

                    {/* Progress */}
                    <div className="mt-6">
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span>
                          ₹{campaign.raised.toLocaleString()} Raised
                        </span>
                        <span>{progress.toFixed(0)}%</span>
                      </div>

                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-green-600"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between mt-3 text-sm text-gray-600">
                        <span>
                          Goal ₹{campaign.goal.toLocaleString()}
                        </span>

                        {campaign.status === "Active" ? (
                          <span>{campaign.daysLeft} Days Left</span>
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
                        {campaign.status === "Active"
                          ? `Ends in ${campaign.daysLeft} days`
                          : "Campaign Successfully Completed"}
                      </span>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex gap-3">
                      <Link
                        to="/donation"
                        className="flex-1 py-3 cursor-pointer rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-semibold hover:from-[var(--color-accent)] hover:to-[var(--color-accent)] transition flex items-center justify-center gap-2"
                      >
                        <FaHandHoldingHeart />
                        Donate Now
                      </Link>

                      <Link
                        to={`/campaigns/${campaign.id}`}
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
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Campaign;