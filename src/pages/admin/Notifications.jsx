import React, { useMemo, useState } from "react";

import {
  FaBell,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaRupeeSign,
  FaCreditCard,
  FaHeart,
  FaCheckDouble,
  FaTrash,
} from "react-icons/fa";

function Notifications() {
  const [activeFilter, setActiveFilter] = useState("all");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      title: "Donation Received",
      message:
        "Rahul Sharma donated ₹5,000 to Education For Every Child.",
      transactionId: "TXN20260814001",
      amount: 5000,
      date: "2026-08-14T09:30:00",
      read: false,
    },

    {
      id: 2,
      type: "success",
      title: "Payment Successful",
      message:
        "A donation of ₹2,500 from Priya Verma was successfully received.",
      transactionId: "TXN20260814002",
      amount: 2500,
      date: "2026-08-14T08:15:00",
      read: false,
    },

    {
      id: 3,
      type: "pending",
      title: "Payment Pending",
      message:
        "A payment of ₹1,000 from Amit Kumar is currently pending.",
      transactionId: "TXN20260813003",
      amount: 1000,
      date: "2026-08-13T17:45:00",
      read: false,
    },

    {
      id: 4,
      type: "success",
      title: "Direct Donation Received",
      message:
        "Neha Singh made a direct donation of ₹1,500 to the foundation.",
      transactionId: "TXN20260813004",
      amount: 1500,
      date: "2026-08-13T15:20:00",
      read: true,
    },

    {
      id: 5,
      type: "failed",
      title: "Payment Failed",
      message:
        "The payment of ₹3,000 from Suresh Gupta could not be completed.",
      transactionId: "TXN20260812005",
      amount: 3000,
      date: "2026-08-12T13:10:00",
      read: true,
    },

    {
      id: 6,
      type: "success",
      title: "Large Donation Received",
      message:
        "Anjali Mehta donated ₹10,000 to Education For Every Child.",
      transactionId: "TXN20260812006",
      amount: 10000,
      date: "2026-08-12T11:40:00",
      read: true,
    },

    {
      id: 7,
      type: "success",
      title: "Donation Payment Confirmed",
      message:
        "Vikas Yadav's donation of ₹750 has been successfully confirmed.",
      transactionId: "TXN20260811007",
      amount: 750,
      date: "2026-08-11T16:30:00",
      read: true,
    },

    {
      id: 8,
      type: "pending",
      title: "Donation Awaiting Confirmation",
      message:
        "A donation of ₹1,200 from Rohit Jain is awaiting payment confirmation.",
      transactionId: "TXN20260809009",
      amount: 1200,
      date: "2026-08-09T10:30:00",
      read: true,
    },
  ]);

  // =========================================================
  // FILTER
  // =========================================================

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") {
      return notifications;
    }

    if (activeFilter === "unread") {
      return notifications.filter(
        (notification) => !notification.read
      );
    }

    return notifications.filter(
      (notification) =>
        notification.type === activeFilter
    );
  }, [notifications, activeFilter]);

  // =========================================================
  // COUNTS
  // =========================================================

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const pendingCount = notifications.filter(
    (notification) => notification.type === "pending"
  ).length;

  const successCount = notifications.filter(
    (notification) => notification.type === "success"
  ).length;

  // =========================================================
  // MARK ONE AS READ
  // =========================================================

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              read: true,
            }
          : notification
      )
    );
  };

  // =========================================================
  // MARK ALL AS READ
  // =========================================================

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  // =========================================================
  // DELETE NOTIFICATION
  // =========================================================

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter(
        (notification) => notification.id !== id
      )
    );
  };

  // =========================================================
  // DATE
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
  // AMOUNT
  // =========================================================

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // =========================================================
  // NOTIFICATION CONFIG
  // =========================================================

  const getNotificationConfig = (type) => {
    switch (type) {
      case "success":
        return {
          icon: FaCheckCircle,
          iconClass:
            "bg-emerald-50 text-emerald-600",
        };

      case "pending":
        return {
          icon: FaClock,
          iconClass:
            "bg-amber-50 text-amber-600",
        };

      case "failed":
        return {
          icon: FaTimesCircle,
          iconClass:
            "bg-red-50 text-red-600",
        };

      default:
        return {
          icon: FaBell,
          iconClass:
            "bg-gray-100 text-gray-500",
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      <div className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-7">

          <div>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />

              Notifications
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-950 mt-2">
              Payment Notifications
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Stay updated with donation and payment activity.
            </p>

          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
            >
              <FaCheckDouble />

              Mark all as read
            </button>
          )}

        </div>

        {/* =====================================================
            SUMMARY
        ====================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

          {/* UNREAD */}

          <div className="bg-[#122b50] rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-white/50">
                  Unread Notifications
                </p>

                <h2 className="text-2xl font-bold text-white mt-2">
                  {unreadCount}
                </h2>

              </div>

              <div className="w-11 h-11 rounded-xl bg-white/10 text-[var(--color-primary-bright)] flex items-center justify-center">
                <FaBell />
              </div>

            </div>

          </div>

          {/* SUCCESS */}

          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-gray-400">
                  Successful Payments
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {successCount}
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

                <p className="text-xs text-gray-400">
                  Pending Payments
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

        </div>

        {/* =====================================================
            FILTERS
        ====================================================== */}

        <div className="bg-white border border-gray-100 rounded-2xl p-3 mb-5 shadow-sm">

          <div className="flex gap-2 overflow-x-auto">

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeFilter === "all"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              All
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("unread")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeFilter === "unread"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Unread
              {unreadCount > 0 && (
                <span className="ml-1.5">
                  ({unreadCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("success")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeFilter === "success"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Successful
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("pending")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeFilter === "pending"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Pending
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("failed")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeFilter === "failed"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Failed
            </button>

          </div>

        </div>

        {/* =====================================================
            NOTIFICATION LIST
        ====================================================== */}

        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

          <div className="px-5 sm:px-6 py-5 border-b border-gray-100">

            <h2 className="text-lg font-bold text-gray-950">
              Recent Payment Activity
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Donation and payment related notifications
            </p>

          </div>

          <div className="divide-y divide-gray-100">

            {filteredNotifications.map((notification) => {

              const config =
                getNotificationConfig(
                  notification.type
                );

              const NotificationIcon =
                config.icon;

              return (
                <div
                  key={notification.id}
                  className={`p-5 sm:p-6 transition hover:bg-gray-50 ${
                    !notification.read
                      ? "bg-orange-50/30"
                      : ""
                  }`}
                >

                  <div className="flex items-start gap-4">

                    {/* ICON */}

                    <div
                      className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center ${config.iconClass}`}
                    >
                      <NotificationIcon />
                    </div>

                    {/* CONTENT */}

                    <div className="flex-1 min-w-0">

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">

                        <div>

                          <div className="flex items-center gap-2">

                            <h3 className="text-sm font-bold text-gray-900">
                              {notification.title}
                            </h3>

                            {!notification.read && (
                              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                            )}

                          </div>

                          <p className="text-sm text-gray-500 mt-1 leading-6">
                            {notification.message}
                          </p>

                        </div>

                        <div className="shrink-0">

                          <p className="text-sm font-bold text-gray-900">
                            {formatAmount(
                              notification.amount
                            )}
                          </p>

                        </div>

                      </div>

                      {/* DETAILS */}

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">

                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <FaCreditCard />

                          {notification.transactionId}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <FaClock />

                          {formatDate(
                            notification.date
                          )}

                          <span>•</span>

                          {formatTime(
                            notification.date
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <FaHeart />

                          Donation Payment
                        </div>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="flex items-center gap-1">

                      {!notification.read && (
                        <button
                          type="button"
                          onClick={() =>
                            markAsRead(
                              notification.id
                            )
                          }
                          title="Mark as read"
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 transition"
                        >
                          <FaCheckDouble />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          deleteNotification(
                            notification.id
                          )
                        }
                        title="Delete"
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* EMPTY */}

          {filteredNotifications.length === 0 && (
            <div className="py-16 text-center">

              <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center">
                <FaBell />
              </div>

              <h3 className="mt-4 text-base font-bold text-gray-900">
                No notifications
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                There are no notifications in this category.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Notifications;