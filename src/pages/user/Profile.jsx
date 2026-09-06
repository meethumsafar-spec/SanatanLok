import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle,
  FaIdBadge,
  FaCalendarAlt,
  FaUserShield,
  FaExclamationCircle,
  FaSyncAlt,
  FaLock,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { accessToken, user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useLayoutEffect(()=>{
    if(!accessToken && !user?.role === "user") navigate("/");
  },[accessToken])

  // =========================================================
  // AUTH HEADERS
  // =========================================================
  const getAuthHeaders = () => {
    const token =
      accessToken ||
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("token");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  };

  // =========================================================
  // GET PROFILE
  // =========================================================
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/user/profile", {
        headers: getAuthHeaders(),
      });

      const user =
        response?.data?.data?.user ||
        response?.data?.user;

      if (!user) {
        throw new Error("Profile information not found.");
      }

      setProfile(user);
    } catch (error) {
      console.error("GetProfile Error:", error);

      setError(
        error?.response?.data?.message ||
          "Unable to load your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================
  useEffect(() => {
    if (accessToken) {
      fetchProfile();
    }
  }, [accessToken]);

  // =========================================================
  // FULL NAME
  // =========================================================
  const fullName = useMemo(() => {
    if (!profile) return "User";

    return `${profile.firstName || ""} ${
      profile.lastName || ""
    }`.trim() || "User";
  }, [profile]);

  // =========================================================
  // INITIALS
  // =========================================================
  const initials = useMemo(() => {
    if (!profile) return "U";

    const first =
      profile.firstName?.charAt(0) || "";

    const last =
      profile.lastName?.charAt(0) || "";

    return `${first}${last}`.toUpperCase() || "U";
  }, [profile]);

  // =========================================================
  // DATE FORMAT
  // =========================================================
  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================================================
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <>
        <Header />

        <main className="min-h-[70vh] bg-[var(--color-blue-bg)] flex items-center justify-center px-6">
          <div className="text-center">
            <div className="relative w-14 h-14 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-gray-200" />

              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--color-primary)] animate-spin" />
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Loading your profile...
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================
  if (!profile) {
    return (
      <>
        <Header />

        <main className="min-h-[70vh] bg-[var(--color-blue-bg)] flex items-center justify-center px-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center max-w-md w-full shadow-lg">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 text-red-500 flex items-center justify-center">
              <FaExclamationCircle className="text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              Unable to load profile
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {error || "Something went wrong while loading your profile."}
            </p>

            <button
              onClick={fetchProfile}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition"
            >
              <FaSyncAlt />
              Try Again
            </button>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="bg-[var(--color-blue-bg)] min-h-screen py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* =====================================================
              PAGE HEADER
          ====================================================== */}
          <div className="mb-8">

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              My Account
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mt-2">
              My Profile
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              View and manage your personal account information.
            </p>
          </div>

          {/* =====================================================
              PROFILE HERO
          ====================================================== */}
          <div className="relative overflow-hidden bg-[#122b50] rounded-3xl mb-6 shadow-xl">

            {/* Decorative circles */}
            <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />

            <div className="absolute right-32 -bottom-40 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10">

              <div className="flex flex-col sm:flex-row sm:items-center gap-6">

                {/* =================================================
                    AVATAR
                ================================================== */}
                <div className="relative shrink-0">

                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[var(--color-primary)] flex items-center justify-center text-white text-3xl sm:text-4xl font-bold border-4 border-white/10 shadow-xl">
                    {initials}
                  </div>

                  {profile.isVerified && (
                    <div className="absolute -right-2 -bottom-2 w-9 h-9 rounded-xl bg-emerald-500 border-4 border-[#122b50] flex items-center justify-center text-white text-xs">
                      <FaCheckCircle />
                    </div>
                  )}

                </div>

                {/* =================================================
                    USER INFORMATION
                ================================================== */}
                <div className="flex-1">

                  <div className="flex flex-wrap items-center gap-3">

                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      {fullName}
                    </h2>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/20 text-[var(--color-primary-bright)] text-xs font-semibold">
                      <FaUserShield />
                      {profile.role === "user" ? "Member" : profile.role || "User"}
                    </span>

                  </div>

                  <p className="text-sm text-white/60 mt-2">
                    {profile.email}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-5">

                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <FaIdBadge />

                      <span>
                        ID: {String(profile.id || "").slice(-8)}
                      </span>
                    </div>

                    {profile.isVerified && (
                      <div className="flex items-center gap-2 text-xs text-emerald-400">
                        <FaCheckCircle />
                        Verified account
                      </div>
                    )}

                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* =====================================================
              MAIN CONTENT
          ====================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-6">

            {/* ===================================================
                ACCOUNT INFORMATION
            ==================================================== */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">

              <div className="p-6 border-b border-gray-100">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <FaUser />
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-950">
                      Account Information
                    </h2>

                    <p className="text-xs text-gray-400 mt-0.5">
                      Your personal account details
                    </p>
                  </div>

                </div>

              </div>

              <div className="p-6">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <InfoItem
                    label="First Name"
                    value={profile.firstName || "—"}
                  />

                  <InfoItem
                    label="Last Name"
                    value={profile.lastName || "—"}
                  />

                  <InfoItem
                    label="Email Address"
                    value={profile.email || "—"}
                  />

                  <InfoItem
                    label="Account Role"
                    value={profile.role === "user" ? "Member" : profile.role || "User"}
                    capitalize
                  />

                  <InfoItem
                    label="User ID"
                    value={profile.id || "—"}
                  />

                </div>

              </div>
            </div>

            {/* ===================================================
                ACCOUNT STATUS
            ==================================================== */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">

              <div className="p-6 border-b border-gray-100">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center">
                    <FaShieldAlt />
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-950">
                      Account Status
                    </h2>

                    <p className="text-xs text-gray-400 mt-0.5">
                      Security and verification
                    </p>
                  </div>

                </div>

              </div>

              <div className="p-6 space-y-4">

                {/* Verification */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">

                  <div className="flex items-center justify-between gap-4">

                    <div className="flex items-center gap-3">

                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          profile.isVerified
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-amber-100 text-amber-600"
                        }`}
                      >
                        <FaCheckCircle />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          Email Verification
                        </p>

                        <p className="text-xs text-gray-500 mt-0.5">
                          {profile.isVerified
                            ? "Your email is verified."
                            : "Your email is not verified."}
                        </p>
                      </div>

                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        profile.isVerified
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {profile.isVerified ? "Verified" : "Pending"}
                    </span>

                  </div>
                </div>

                {/* Account Type */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <FaUserShield />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Account Type
                      </p>

                      <p className="text-xs text-gray-500 mt-0.5 capitalize">
                        {profile.role === "user" ? "Member" : profile.role || "User"} account
                      </p>
                    </div>

                  </div>

                </div>

                {/* Security */}
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <FaLock />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        Account Secure
                      </p>

                      <p className="text-xs text-emerald-700 mt-0.5">
                        Your account information is protected.
                      </p>
                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* =====================================================
              EMAIL CARD
          ====================================================== */}
          <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-6">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Registered Email
                  </p>

                  <p className="mt-1 text-sm sm:text-base font-semibold text-gray-900 break-all">
                    {profile.email}
                  </p>
                </div>

              </div>

              {profile.isVerified && (
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-full">
                  <FaCheckCircle />
                  Verified Email
                </span>
              )}

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

// =============================================================
// INFO ITEM
// =============================================================
function InfoItem({ label, value, capitalize = false }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={`mt-1.5 text-sm font-semibold text-gray-900 break-all ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export default Profile;