import React, { useLayoutEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

import {
    FaReceipt,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaArrowRight,
    FaSearch,
    FaHeart,
    FaExternalLinkAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Transactions() {

    const { accessToken, user } = useAuth();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    useLayoutEffect(() => {
        if (!accessToken && !user?.role === "user") navigate("/");
    }, [accessToken])

    // =========================================================
    // STATIC TRANSACTION DATA
    // =========================================================
    const transactions_ = [
        {
            id: "TXN20260813001",
            amount: 2500,
            date: "2026-08-13T11:30:00",
            status: "success",
            paymentMethod: "UPI",
            campaignId: "education-for-every-child",
            campaignTitle: "Education For Every Child",
        },
        {
            id: "TXN20260809002",
            amount: 1000,
            date: "2026-08-09T15:45:00",
            status: "success",
            paymentMethod: "Credit Card",
            campaignId: "healthcare-for-all",
            campaignTitle: "Healthcare For All",
        },
        {
            id: "TXN20260805003",
            amount: 500,
            date: "2026-08-05T10:20:00",
            status: "pending",
            paymentMethod: "UPI",
            campaignId: "feed-the-hungry",
            campaignTitle: "Feed The Hungry",
        },
        {
            id: "TXN20260728004",
            amount: 1500,
            date: "2026-07-28T18:10:00",
            status: "success",
            paymentMethod: "Net Banking",
            campaignId: null,
            campaignTitle: null,
        },
        {
            id: "TXN20260722005",
            amount: 750,
            date: "2026-07-22T12:15:00",
            status: "failed",
            paymentMethod: "UPI",
            campaignId: "support-elderly",
            campaignTitle: "Support The Elderly",
        },
        {
            id: "TXN20260715006",
            amount: 3000,
            date: "2026-07-15T16:40:00",
            status: "success",
            paymentMethod: "Credit Card",
            campaignId: "education-for-every-child",
            campaignTitle: "Education For Every Child",
        },
    ];

    const [transactions, setTransactions] = useState([]);

    // =========================================================
    // FILTER TRANSACTIONS
    // =========================================================
    const filteredTransactions = useMemo(() => {
        return transactions.filter((transaction) => {
            const matchesStatus =
                status === "all" ||
                transaction.status === status;

            const searchText = search.toLowerCase();

            const matchesSearch =
                transaction.id.toLowerCase().includes(searchText) ||
                transaction.campaignTitle
                    ?.toLowerCase()
                    .includes(searchText) ||
                transaction.paymentMethod
                    .toLowerCase()
                    .includes(searchText);

            return matchesStatus && matchesSearch;
        });
    }, [search, status]);

    // =========================================================
    // STATISTICS
    // =========================================================
    const totalDonated = transactions
        .filter((item) => item.status === "success")
        .reduce((sum, item) => sum + item.amount, 0);

    const successfulCount = transactions.filter(
        (item) => item.status === "success"
    ).length;

    const pendingCount = transactions.filter(
        (item) => item.status === "pending"
    ).length;

    const failedCount = transactions.filter(
        (item) => item.status === "failed"
    ).length;

    // =========================================================
    // DATE FORMAT
    // =========================================================
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // =========================================================
    // CURRENCY
    // =========================================================
    const formatAmount = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // =========================================================
    // STATUS CONFIG
    // =========================================================
    const getStatusConfig = (transactionStatus) => {
        switch (transactionStatus) {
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
        <>
            <Header />

            <main className="bg-[var(--color-blue-bg)] min-h-screen py-10 sm:py-14">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* =====================================================
              PAGE HEADER
          ====================================================== */}
                    <div className="mb-8">

                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                            My Account
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">

                            <div>

                                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mt-2">
                                    My Donations
                                </h1>

                                <p className="text-sm text-gray-500 mt-2">
                                    View your donation history and transaction details.
                                </p>

                            </div>

                            {/* DONATE BUTTON */}
                            <Link
                                to="/donation"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-sm font-semibold transition shadow-sm"
                            >
                                <FaHeart />
                                Make a Donation
                            </Link>

                        </div>
                    </div>

                    {/* =====================================================
              SUMMARY CARDS
          ====================================================== */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">

                        {/* TOTAL */}
                        <div className="bg-[#122b50] rounded-2xl p-5 shadow-sm">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-xs text-white/50 font-medium">
                                        Total Donated
                                    </p>

                                    <h2 className="text-2xl font-bold text-white mt-2">
                                        {formatAmount(totalDonated)}
                                    </h2>
                                </div>

                                <div className="w-11 h-11 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary-bright)] flex items-center justify-center">
                                    <FaHeart />
                                </div>

                            </div>

                        </div>

                        {/* SUCCESS */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-xs text-gray-400 font-medium">
                                        Successful
                                    </p>

                                    <h2 className="text-2xl font-bold text-gray-900 mt-2">
                                        {successfulCount}
                                    </h2>
                                </div>

                                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                    <FaCheckCircle />
                                </div>

                            </div>

                        </div>

                        {/* PENDING */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-xs text-gray-400 font-medium">
                                        Pending
                                    </p>

                                    <h2 className="text-2xl font-bold text-gray-900 mt-2">
                                        {pendingCount}
                                    </h2>
                                </div>

                                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                    <FaClock />
                                </div>

                            </div>

                        </div>

                        {/* FAILED */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-xs text-gray-400 font-medium">
                                        Failed
                                    </p>

                                    <h2 className="text-2xl font-bold text-gray-900 mt-2">
                                        {failedCount}
                                    </h2>
                                </div>

                                <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                                    <FaTimesCircle />
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* =====================================================
              TRANSACTIONS
          ====================================================== */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">

                        {/* HEADER */}
                        <div className="p-5 sm:p-6 border-b border-gray-100">

                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                                <div>

                                    <h2 className="text-lg font-bold text-gray-950">
                                        Donation History
                                    </h2>

                                    <p className="text-xs text-gray-400 mt-1">
                                        All your donation transactions
                                    </p>

                                </div>

                                {/* SEARCH + FILTER */}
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
                                            placeholder="Search transaction..."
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

                                </div>

                            </div>

                        </div>

                        {/* =================================================
                DESKTOP TABLE
            ================================================== */}
                        <div className="hidden lg:block overflow-x-auto">

                            <table className="w-full">

                                <thead>
                                    <tr className="bg-gray-50/70 border-b border-gray-100">

                                        <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                            Transaction
                                        </th>

                                        <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                            Donation
                                        </th>

                                        <th className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                            Payment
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

                                    {filteredTransactions.map((transaction) => {

                                        const statusConfig =
                                            getStatusConfig(transaction.status);

                                        const StatusIcon =
                                            statusConfig.icon;

                                        return (
                                            <tr
                                                key={transaction.id}
                                                className="hover:bg-gray-50/60 transition"
                                            >

                                                {/* TRANSACTION */}
                                                <td className="px-6 py-5">

                                                    <p className="text-sm font-semibold text-gray-900">
                                                        {transaction.id}
                                                    </p>

                                                    <p className="text-xs text-gray-400 mt-1">
                                                        Donation
                                                    </p>

                                                </td>

                                                {/* DONATION */}
                                                <td className="px-6 py-5">

                                                    <p className="text-sm font-bold text-gray-900">
                                                        {formatAmount(transaction.amount)}
                                                    </p>

                                                    {transaction.campaignId ? (
                                                        <Link
                                                            to={`/campaigns/${transaction.campaignId}`}
                                                            className="text-xs text-[var(--color-primary)] hover:underline mt-1 inline-flex items-center gap-1"
                                                        >
                                                            {transaction.campaignTitle}
                                                            <FaExternalLinkAlt className="text-[9px]" />
                                                        </Link>
                                                    ) : (
                                                        <span className="text-xs text-gray-400 mt-1 block">
                                                            Direct Donation
                                                        </span>
                                                    )}

                                                </td>

                                                {/* PAYMENT */}
                                                <td className="px-6 py-5">

                                                    <span className="text-sm text-gray-700">
                                                        {transaction.paymentMethod}
                                                    </span>

                                                </td>

                                                {/* DATE */}
                                                <td className="px-6 py-5">

                                                    <p className="text-sm text-gray-700">
                                                        {formatDate(transaction.date)}
                                                    </p>

                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {formatTime(transaction.date)}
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

                                                    {transaction.campaignId ? (
                                                        <Link
                                                            to={`/campaigns/${transaction.campaignId}`}
                                                            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
                                                        >
                                                            View Campaign
                                                            <FaArrowRight />
                                                        </Link>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">
                                                            —
                                                        </span>
                                                    )}

                                                </td>

                                            </tr>
                                        );
                                    })}

                                </tbody>

                            </table>

                        </div>

                        {/* =================================================
                MOBILE CARDS
            ================================================== */}
                        <div className="lg:hidden divide-y divide-gray-100">

                            {filteredTransactions.map((transaction) => {

                                const statusConfig =
                                    getStatusConfig(transaction.status);

                                const StatusIcon =
                                    statusConfig.icon;

                                return (
                                    <div
                                        key={transaction.id}
                                        className="p-5"
                                    >

                                        <div className="flex items-start justify-between gap-4">

                                            <div>

                                                <p className="text-xs text-gray-400">
                                                    Transaction ID
                                                </p>

                                                <p className="text-sm font-bold text-gray-900 mt-1">
                                                    {transaction.id}
                                                </p>

                                            </div>

                                            <span
                                                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-semibold ${statusConfig.className}`}
                                            >
                                                <StatusIcon />
                                                {statusConfig.label}
                                            </span>

                                        </div>

                                        <div className="mt-5">

                                            <p className="text-xs text-gray-400">
                                                Donation
                                            </p>

                                            <p className="text-xl font-bold text-gray-900 mt-1">
                                                {formatAmount(transaction.amount)}
                                            </p>

                                            {transaction.campaignId ? (
                                                <Link
                                                    to={`/campaigns/${transaction.campaignId}`}
                                                    className="inline-flex items-center gap-1 text-xs text-[var(--color-primary)] hover:underline mt-2"
                                                >
                                                    {transaction.campaignTitle}
                                                    <FaExternalLinkAlt className="text-[9px]" />
                                                </Link>
                                            ) : (
                                                <span className="text-xs text-gray-400 mt-2 block">
                                                    Direct Donation
                                                </span>
                                            )}

                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-gray-100">

                                            <div>

                                                <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                                                    Payment
                                                </p>

                                                <p className="text-xs font-semibold text-gray-700 mt-1">
                                                    {transaction.paymentMethod}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-[10px] uppercase tracking-wide font-semibold text-gray-400">
                                                    Date
                                                </p>

                                                <p className="text-xs font-semibold text-gray-700 mt-1">
                                                    {formatDate(transaction.date)}
                                                </p>

                                            </div>

                                        </div>

                                        {transaction.campaignId && (
                                            <Link
                                                to={`/campaigns/${transaction.campaignId}`}
                                                className="mt-5 w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-dark)] transition"
                                            >
                                                View Campaign
                                                <FaArrowRight />
                                            </Link>
                                        )}

                                    </div>
                                );
                            })}

                        </div>

                        {/* =================================================
                EMPTY
            ================================================== */}
                        {filteredTransactions.length === 0 && (
                            <div className="py-16 text-center px-6">

                                <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center">
                                    <FaReceipt className="text-xl" />
                                </div>

                                <h3 className="mt-5 text-base font-bold text-gray-900">
                                    No transactions found
                                </h3>

                                <p className="text-sm text-gray-500 mt-2">
                                    Try changing your search or status filter.
                                </p>

                            </div>
                        )}

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
}

export default Transactions;
