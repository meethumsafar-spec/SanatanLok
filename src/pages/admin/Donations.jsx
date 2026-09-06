import React, { useMemo, useState } from "react";

import {
  FaSearch,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaHeart,
  FaRupeeSign,
  FaUsers,
  FaReceipt,
  FaEye,
  FaFilter,
  FaDownload,
} from "react-icons/fa";

function Donations() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [paymentMethod, setPaymentMethod] = useState("all");

  // =========================================================
  // STATIC DONATION DATA
  // =========================================================
  const donations_ = [
    {
      id: "DON20260814001",
      transactionId: "TXN20260814001",

      donor: {
        name: "Rahul Sharma",
        email: "rahul.sharma@gmail.com",
        phone: "+91 98765 43210",
      },

      campaignId: "education-for-every-child",
      campaign: "Education For Every Child",

      amount: 5000,

      paymentMethod: "UPI",

      status: "success",

      date: "2026-08-14T09:30:00",
    },

    {
      id: "DON20260814002",
      transactionId: "TXN20260814002",

      donor: {
        name: "Priya Verma",
        email: "priya.verma@gmail.com",
        phone: "+91 98123 45678",
      },

      campaignId: "healthcare-for-all",
      campaign: "Healthcare For All",

      amount: 2500,

      paymentMethod: "Credit Card",

      status: "success",

      date: "2026-08-14T08:15:00",
    },

    {
      id: "DON20260813003",
      transactionId: "TXN20260813003",

      donor: {
        name: "Amit Kumar",
        email: "amit.kumar@gmail.com",
        phone: "+91 97654 32109",
      },

      campaignId: "feed-the-hungry",
      campaign: "Feed The Hungry",

      amount: 1000,

      paymentMethod: "Net Banking",

      status: "pending",

      date: "2026-08-13T17:45:00",
    },

    {
      id: "DON20260813004",
      transactionId: "TXN20260813004",

      donor: {
        name: "Neha Singh",
        email: "neha.singh@gmail.com",
        phone: "+91 98989 12121",
      },

      campaignId: null,
      campaign: null,

      amount: 1500,

      paymentMethod: "UPI",

      status: "success",

      date: "2026-08-13T15:20:00",
    },

    {
      id: "DON20260812005",
      transactionId: "TXN20260812005",

      donor: {
        name: "Suresh Gupta",
        email: "suresh.gupta@gmail.com",
        phone: "+91 98770 11223",
      },

      campaignId: "support-elderly",
      campaign: "Support The Elderly",

      amount: 3000,

      paymentMethod: "Credit Card",

      status: "failed",

      date: "2026-08-12T13:10:00",
    },

    {
      id: "DON20260812006",
      transactionId: "TXN20260812006",

      donor: {
        name: "Anjali Mehta",
        email: "anjali.mehta@gmail.com",
        phone: "+91 98221 33445",
      },

      campaignId: "education-for-every-child",
      campaign: "Education For Every Child",

      amount: 10000,

      paymentMethod: "UPI",

      status: "success",

      date: "2026-08-12T11:40:00",
    },

    {
      id: "DON20260811007",
      transactionId: "TXN20260811007",

      donor: {
        name: "Vikas Yadav",
        email: "vikas.yadav@gmail.com",
        phone: "+91 99111 22334",
      },

      campaignId: "healthcare-for-all",
      campaign: "Healthcare For All",

      amount: 750,

      paymentMethod: "UPI",

      status: "success",

      date: "2026-08-11T16:30:00",
    },

    {
      id: "DON20260810008",
      transactionId: "TXN20260810008",

      donor: {
        name: "Pooja Agarwal",
        email: "pooja.agarwal@gmail.com",
        phone: "+91 98888 77665",
      },

      campaignId: null,
      campaign: null,

      amount: 2000,

      paymentMethod: "Net Banking",

      status: "success",

      date: "2026-08-10T14:20:00",
    },

    {
      id: "DON20260809009",
      transactionId: "TXN20260809009",

      donor: {
        name: "Rohit Jain",
        email: "rohit.jain@gmail.com",
        phone: "+91 98000 11223",
      },

      campaignId: "feed-the-hungry",
      campaign: "Feed The Hungry",

      amount: 1200,

      paymentMethod: "UPI",

      status: "pending",

      date: "2026-08-09T10:30:00",
    },

    {
      id: "DON20260808010",
      transactionId: "TXN20260808010",

      donor: {
        name: "Kavita Sharma",
        email: "kavita.sharma@gmail.com",
        phone: "+91 97777 88990",
      },

      campaignId: "education-for-every-child",
      campaign: "Education For Every Child",

      amount: 4500,

      paymentMethod: "Credit Card",

      status: "success",

      date: "2026-08-08T18:00:00",
    },
  ];

  const [donations, setDonations] = useState([]);

  // =========================================================
  // FILTER DONATIONS
  // =========================================================
  const filteredDonations = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return donations.filter((donation) => {
      const matchesStatus =
        status === "all" ||
        donation.status === status;

      const matchesPayment =
        paymentMethod === "all" ||
        donation.paymentMethod === paymentMethod;

      const matchesSearch =
        !searchValue ||
        donation.id.toLowerCase().includes(searchValue) ||
        donation.transactionId
          .toLowerCase()
          .includes(searchValue) ||
        donation.donor.name
          .toLowerCase()
          .includes(searchValue) ||
        donation.donor.email
          .toLowerCase()
          .includes(searchValue) ||
        donation.campaign
          ?.toLowerCase()
          .includes(searchValue);

      return (
        matchesStatus &&
        matchesPayment &&
        matchesSearch
      );
    });
  }, [search, status, paymentMethod]);

  // =========================================================
  // STATISTICS
  // =========================================================
  const successfulDonations = donations.filter(
    (item) => item.status === "success"
  );

  const pendingDonations = donations.filter(
    (item) => item.status === "pending"
  );

  const failedDonations = donations.filter(
    (item) => item.status === "failed"
  );

  const totalAmount = successfulDonations.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const uniqueDonors = new Set(
    donations.map((item) => item.donor.email)
  ).size;

  // =========================================================
  // FORMAT CURRENCY
  // =========================================================
  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =========================================================
  // FORMAT TIME
  // =========================================================
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // =========================================================
  // STATUS CONFIG
  // =========================================================
  const getStatusConfig = (value) => {
    switch (value) {
      case "success":
        return {
          label: "Successful",
          icon: FaCheckCircle,
          className:
            "bg-emerald-50 text-emerald-700 border-emerald-100",
        };

      case "pending":
        return {
          label: "Pending",
          icon: FaClock,
          className:
            "bg-amber-50 text-amber-700 border-amber-100",
        };

      case "failed":
        return {
          label: "Failed",
          icon: FaTimesCircle,
          className:
            "bg-red-50 text-red-700 border-red-100",
        };

      default:
        return {
          label: "Unknown",
          icon: FaClock,
          className:
            "bg-gray-50 text-gray-600 border-gray-100",
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      <div className="max-w-[1500px] mx-auto p-4 sm:p-6 lg:p-8">

        {/* =====================================================
            PAGE HEADER
        ====================================================== */}
        <div className="mb-7">

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />

            Donations
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

            <div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mt-2">
                All Donations
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Manage and monitor all donations received through the foundation.
              </p>

            </div>

            {/* EXPORT */}
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition shadow-sm"
            >
              <FaDownload />

              Export Donations
            </button>

          </div>

        </div>

        {/* =====================================================
            STATISTICS
        ====================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">

          {/* TOTAL AMOUNT */}
          <div className="bg-[#122b50] rounded-2xl p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-white/50 font-medium">
                  Total Collected
                </p>

                <h2 className="text-2xl font-bold text-white mt-2">
                  {formatAmount(totalAmount)}
                </h2>

                <p className="text-[11px] text-white/40 mt-1">
                  Successful donations
                </p>

              </div>

              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary-bright)] flex items-center justify-center">
                <FaRupeeSign />
              </div>

            </div>

          </div>

          {/* DONATIONS */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-gray-400 font-medium">
                  Successful Donations
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {successfulDonations.length}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <FaCheckCircle />
              </div>

            </div>

          </div>

          {/* PENDING */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-gray-400 font-medium">
                  Pending Donations
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {pendingDonations.length}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <FaClock />
              </div>

            </div>

          </div>

          {/* DONORS */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-gray-400 font-medium">
                  Unique Donors
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {uniqueDonors}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FaUsers />
              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            DONATIONS TABLE
        ====================================================== */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">

          {/* TABLE HEADER */}
          <div className="p-5 sm:p-6 border-b border-gray-100">

            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">

              <div>

                <h2 className="text-lg font-bold text-gray-950">
                  Donation Records
                </h2>

                <p className="text-xs text-gray-400 mt-1">
                  Showing {filteredDonations.length} of{" "}
                  {donations.length} donations
                </p>

              </div>

              {/* FILTERS */}
              <div className="flex flex-col sm:flex-row gap-3">

                {/* SEARCH */}
                <div className="relative">

                  <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Search donations..."
                    className="w-full sm:w-64 h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] focus:ring-4 focus:ring-orange-100 outline-none text-sm transition"
                  />

                </div>

                {/* STATUS */}
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value)
                  }
                  className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] outline-none text-sm"
                >
                  <option value="all">
                    All Status
                  </option>

                  <option value="success">
                    Successful
                  </option>

                  <option value="pending">
                    Pending
                  </option>

                  <option value="failed">
                    Failed
                  </option>
                </select>

                {/* PAYMENT */}
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                  className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] outline-none text-sm"
                >
                  <option value="all">
                    All Payments
                  </option>

                  <option value="UPI">
                    UPI
                  </option>

                  <option value="Credit Card">
                    Credit Card
                  </option>

                  <option value="Net Banking">
                    Net Banking
                  </option>
                </select>

              </div>

            </div>

          </div>

          {/* ===================================================
              DESKTOP TABLE
          ==================================================== */}
          <div className="hidden xl:block overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="bg-gray-50/70 border-b border-gray-100">

                  <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Donor
                  </th>

                  <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Amount
                  </th>

                  <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Transaction
                  </th>

                  <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Date
                  </th>

                  <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Status
                  </th>

                  <th className="text-right px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredDonations.map((donation) => {

                  const statusConfig =
                    getStatusConfig(
                      donation.status
                    );

                  const StatusIcon =
                    statusConfig.icon;

                  return (
                    <tr
                      key={donation.id}
                      className="hover:bg-gray-50/60 transition"
                    >

                      {/* DONOR */}
                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center font-bold text-sm">
                            {donation.donor.name
                              .split(" ")
                              .map((name) =>
                                name.charAt(0)
                              )
                              .slice(0, 2)
                              .join("")
                              .toUpperCase()}
                          </div>

                          <div>

                            <p className="text-sm font-semibold text-gray-900">
                              {donation.donor.name}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                              {donation.donor.email}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* AMOUNT */}
                      <td className="px-6 py-5">

                        <p className="text-sm font-bold text-gray-900">
                          {formatAmount(
                            donation.amount
                          )}
                        </p>

                      </td>

                      {/* TRANSACTION */}
                      <td className="px-6 py-5">

                        <p className="text-xs font-semibold text-gray-700">
                          {donation.transactionId}
                        </p>

                        <p className="text-[11px] text-gray-400 mt-1">
                          {donation.id}
                        </p>

                      </td>

                      {/* DATE */}
                      <td className="px-6 py-5">

                        <p className="text-sm text-gray-700">
                          {formatDate(
                            donation.date
                          )}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {formatTime(
                            donation.date
                          )}
                        </p>

                      </td>

                      {/* STATUS */}
                      <td className="px-6 py-5">

                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-semibold ${statusConfig.className}`}
                        >
                          <StatusIcon />

                          {statusConfig.label}
                        </span>

                      </td>

                      {/* ACTION */}
                      <td className="px-6 py-5 text-right">

                        <button
                          type="button"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gray-50 text-gray-500 hover:bg-[var(--color-primary)] hover:text-white transition"
                          title="View Donation"
                        >
                          <FaEye />
                        </button>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

          {/* ===================================================
              TABLE FOR TABLET
          ==================================================== */}
          <div className="hidden md:block xl:hidden overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead>

                <tr className="bg-gray-50/70 border-b border-gray-100">

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Donor
                  </th>

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Campaign
                  </th>

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Amount
                  </th>

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Payment
                  </th>

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Date
                  </th>

                  <th className="text-left px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Status
                  </th>

                  <th className="text-right px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredDonations.map((donation) => {

                  const statusConfig =
                    getStatusConfig(
                      donation.status
                    );

                  const StatusIcon =
                    statusConfig.icon;

                  return (
                    <tr
                      key={donation.id}
                      className="hover:bg-gray-50/60 transition"
                    >

                      <td className="px-5 py-4">

                        <p className="text-sm font-semibold text-gray-900">
                          {donation.donor.name}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {donation.donor.email}
                        </p>

                      </td>

                      <td className="px-5 py-4">

                        <p className="text-sm text-gray-700">
                          {donation.campaign ||
                            "Direct Donation"}
                        </p>

                      </td>

                      <td className="px-5 py-4">

                        <p className="text-sm font-bold text-gray-900">
                          {formatAmount(
                            donation.amount
                          )}
                        </p>

                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700">
                        {donation.paymentMethod}
                      </td>

                      <td className="px-5 py-4">

                        <p className="text-sm text-gray-700">
                          {formatDate(
                            donation.date
                          )}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {formatTime(
                            donation.date
                          )}
                        </p>

                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-semibold ${statusConfig.className}`}
                        >
                          <StatusIcon />
                          {statusConfig.label}
                        </span>

                      </td>

                      <td className="px-5 py-4 text-right">

                        <button
                          type="button"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gray-50 text-gray-500 hover:bg-[var(--color-primary)] hover:text-white transition"
                        >
                          <FaEye />
                        </button>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

          {/* ===================================================
              MOBILE CARDS
          ==================================================== */}
          <div className="md:hidden divide-y divide-gray-100">

            {filteredDonations.map((donation) => {

              const statusConfig =
                getStatusConfig(
                  donation.status
                );

              const StatusIcon =
                statusConfig.icon;

              return (
                <div
                  key={donation.id}
                  className="p-5"
                >

                  {/* TOP */}
                  <div className="flex items-start justify-between gap-3">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center font-bold text-xs">
                        {donation.donor.name
                          .split(" ")
                          .map((name) =>
                            name.charAt(0)
                          )
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-gray-900">
                          {donation.donor.name}
                        </p>

                        <p className="text-[11px] text-gray-400 mt-1">
                          {donation.donor.email}
                        </p>

                      </div>

                    </div>

                    <span
                      className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10px] font-semibold ${statusConfig.className}`}
                    >
                      <StatusIcon />

                      {statusConfig.label}
                    </span>

                  </div>

                  {/* AMOUNT */}
                  <div className="mt-5">

                    <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                      Donation Amount
                    </p>

                    <p className="text-2xl font-bold text-gray-900 mt-1">
                      {formatAmount(
                        donation.amount
                      )}
                    </p>

                  </div>

                  {/* DETAILS */}
                  <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-gray-100">

                    <div>

                      <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                        Campaign
                      </p>

                      <p className="text-xs font-semibold text-gray-700 mt-1">
                        {donation.campaign ||
                          "Direct Donation"}
                      </p>

                    </div>

                    <div>

                      <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                        Payment
                      </p>

                      <p className="text-xs font-semibold text-gray-700 mt-1">
                        {donation.paymentMethod}
                      </p>

                    </div>

                    <div>

                      <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                        Date
                      </p>

                      <p className="text-xs font-semibold text-gray-700 mt-1">
                        {formatDate(
                          donation.date
                        )}
                      </p>

                    </div>

                    <div>

                      <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                        Transaction
                      </p>

                      <p className="text-xs font-semibold text-gray-700 mt-1 break-all">
                        {donation.transactionId}
                      </p>

                    </div>

                  </div>

                  {/* ACTION */}
                  <button
                    type="button"
                    className="mt-5 w-full h-10 rounded-xl bg-gray-50 text-gray-700 hover:bg-[var(--color-primary)] hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <FaEye />

                    View Donation
                  </button>

                </div>
              );
            })}

          </div>

          {/* ===================================================
              EMPTY STATE
          ==================================================== */}
          {filteredDonations.length === 0 && (
            <div className="py-16 px-6 text-center">

              <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center">
                <FaReceipt className="text-xl" />
              </div>

              <h3 className="mt-5 text-base font-bold text-gray-900">
                No donations found
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Try changing your search or filter.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Donations;
