import React, { useEffect, useMemo, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle,
  FaKey,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaSyncAlt,
  FaCalendarAlt,
  FaIdBadge,
  FaUserShield,
  FaExclamationCircle,
} from "react-icons/fa";

function Profile() {
  const { accessToken } = useAuth();

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================================================
  // FORM
  // =========================================================
  const [form, setForm] = useState({
    oldPassword: "",
    newEmail: "",
    newPassword: "",
  });

  // =========================================================
  // PASSWORD VISIBILITY
  // =========================================================
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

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
  const getProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/admin/profile", {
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
    getProfile();
  }, [accessToken]);

  // =========================================================
  // HANDLE FORM CHANGE
  // =========================================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // =========================================================
  // UPDATE CREDENTIALS
  // =========================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const oldPassword = form.oldPassword.trim();
    const newEmail = form.newEmail.trim();
    const newPassword = form.newPassword;

    // -------------------------------------------------------
    // Validation
    // -------------------------------------------------------
    if (!oldPassword) {
      setError("Please enter your current password.");
      return;
    }

    if (!newEmail && !newPassword) {
      setError(
        "Please provide a new email or a new password."
      );
      return;
    }

    if (newEmail && newEmail === profile?.email) {
      setError(
        "The new email is the same as your current email."
      );
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setError(
        "New password must be at least 6 characters long."
      );
      return;
    }

    try {
      setSaving(true);

      const response = await axios.put(
        "/admin/credentials",
        {
          oldPassword,
          ...(newEmail ? { newEmail } : {}),
          ...(newPassword ? { newPassword } : {}),
        },
        {
          headers: getAuthHeaders(),
        }
      );

      const data = response?.data?.data;

      // -------------------------------------------------------
      // IMPORTANT:
      // Backend returns a new token after changing credentials.
      // -------------------------------------------------------
      if (data?.token) {
        sessionStorage.setItem(
          "accessToken",
          data.token
        );

        localStorage.setItem(
          "token",
          data.token
        );
      }

      if (data?.user) {
        setProfile(data.user);
      } else {
        await getProfile();
      }

      setForm({
        oldPassword: "",
        newEmail: "",
        newPassword: "",
      });

      setSuccess(
        response?.data?.message ||
          "Your credentials were updated successfully."
      );
    } catch (error) {
      console.error(
        "UpdateAdminCredentials Error:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Unable to update your credentials."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // FULL NAME
  // =========================================================
  const fullName = useMemo(() => {
    if (!profile) return "Administrator";

    return `${profile.firstName || ""} ${
      profile.lastName || ""
    }`.trim() || "Administrator";
  }, [profile]);

  // =========================================================
  // INITIALS
  // =========================================================
  const initials = useMemo(() => {
    if (!profile) return "A";

    const first =
      profile.firstName?.charAt(0) || "";

    const last =
      profile.lastName?.charAt(0) || "";

    return `${first}${last}`.toUpperCase() || "A";
  }, [profile]);

  // =========================================================
  // DATE FORMAT
  // =========================================================
  const formatDate = (date) => {
    if (!date) return "—";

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
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-gray-200" />

            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--color-primary)] animate-spin" />
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR WITHOUT PROFILE
  // =========================================================
  if (!profile) {
    return (
      <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center p-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center max-w-md w-full shadow-sm">

          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 text-red-500 flex items-center justify-center">
            <FaExclamationCircle className="text-xl" />
          </div>

          <h2 className="mt-5 text-lg font-bold text-gray-900">
            Unable to load profile
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {error || "Something went wrong."}
          </p>

          <button
            onClick={getProfile}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition"
          >
            <FaSyncAlt />
            Try Again
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">

        {/* ===================================================
            HEADER
        ==================================================== */}
        <div className="mb-7">

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
            Account Settings
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mt-2">
            My Profile
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Manage your administrator account and security settings.
          </p>

        </div>

        {/* ===================================================
            ALERTS
        ==================================================== */}
        {error && (
          <div className="mb-5 flex items-start gap-3 px-4 py-3.5 rounded-xl bg-red-50 border border-red-100 text-red-700">

            <FaExclamationCircle className="mt-0.5 shrink-0" />

            <p className="text-sm">
              {error}
            </p>

          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-3 px-4 py-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700">

            <FaCheckCircle className="mt-0.5 shrink-0" />

            <p className="text-sm">
              {success}
            </p>

          </div>
        )}

        {/* ===================================================
            PROFILE HERO
        ==================================================== */}
        <div className="relative overflow-hidden bg-gray-950 rounded-3xl mb-6">

          {/* Decorative elements */}
          <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />

          <div className="absolute right-32 -bottom-40 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 p-6 sm:p-8">

            <div className="flex flex-col sm:flex-row sm:items-center gap-6">

              {/* AVATAR */}
              <div className="relative shrink-0">

                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={fullName}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-white/10"
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[var(--color-primary)] flex items-center justify-center text-white text-3xl font-bold border-4 border-white/10">
                    {initials}
                  </div>
                )}

                {profile.isVerified && (
                  <div className="absolute -right-2 -bottom-2 w-9 h-9 rounded-xl bg-emerald-500 border-4 border-gray-950 flex items-center justify-center text-white text-xs">
                    <FaCheckCircle />
                  </div>
                )}

              </div>

              {/* NAME */}
              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {fullName}
                  </h2>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/20 text-[var(--color-primary-bright)] text-xs font-semibold">
                    <FaUserShield />
                    Administrator
                  </span>

                </div>

                <p className="text-sm text-white/50 mt-2">
                  {profile.email}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-5">

                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <FaIdBadge />
                    <span>
                      ID: {String(profile.id || "").slice(-8)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <FaCalendarAlt />
                    <span>
                      Joined {formatDate(profile.createdAt)}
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

        {/* ===================================================
            MAIN CONTENT
        ==================================================== */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.15fr] gap-6">

          {/* =================================================
              ACCOUNT INFORMATION
          ================================================== */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">

            <div className="p-6 border-b border-gray-100">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <FaUser />
                </div>

                <div>
                  <h2 className="font-bold text-gray-950">
                    Account Information
                  </h2>

                  <p className="text-xs text-gray-400 mt-0.5">
                    Your administrator account details
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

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
                  value={profile.role || "admin"}
                  capitalize
                />

                <InfoItem
                  label="Account Created"
                  value={formatDate(profile.createdAt)}
                />

                <InfoItem
                  label="Last Updated"
                  value={formatDate(profile.updatedAt)}
                />

              </div>

              {/* VERIFICATION */}
              <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-gray-100">

                <div className="flex items-center justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        profile.isVerified
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-amber-100 text-amber-600"
                      }`}
                    >
                      <FaShieldAlt />
                    </div>

                    <div>

                      <p className="text-sm font-semibold text-gray-900">
                        Account Verification
                      </p>

                      <p className="text-xs text-gray-500 mt-0.5">
                        {profile.isVerified
                          ? "Your account is verified."
                          : "Your account is not verified."}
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
                    {profile.isVerified
                      ? "Verified"
                      : "Pending"}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              SECURITY
          ================================================== */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">

            <div className="p-6 border-b border-gray-100">

              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center">
                    <FaKey />
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-950">
                      Security Settings
                    </h2>

                    <p className="text-xs text-gray-400 mt-0.5">
                      Update your email or password
                    </p>
                  </div>

                </div>

                <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-600 font-medium">
                  <FaLock />
                  Secure
                </div>

              </div>

            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              {/* CURRENT PASSWORD */}
              <div className="mb-5">

                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Current Password
                  <span className="text-red-500 ml-1">
                    *
                  </span>
                </label>

                <div className="relative">

                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <FaLock />
                  </div>

                  <input
                    type={
                      showOldPassword
                        ? "text"
                        : "password"
                    }
                    name="oldPassword"
                    value={form.oldPassword}
                    onChange={handleChange}
                    placeholder="Enter your current password"
                    autoComplete="current-password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] focus:ring-4 focus:ring-orange-100 outline-none text-sm transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowOldPassword(
                        !showOldPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showOldPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>

                </div>

                <p className="text-[11px] text-gray-400 mt-2">
                  Required to make any account credential changes.
                </p>

              </div>

              {/* NEW EMAIL */}
              <div className="mb-5">

                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  New Email Address
                </label>

                <div className="relative">

                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <FaEnvelope />
                  </div>

                  <input
                    type="email"
                    name="newEmail"
                    value={form.newEmail}
                    onChange={handleChange}
                    placeholder={profile.email}
                    autoComplete="email"
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] focus:ring-4 focus:ring-orange-100 outline-none text-sm transition"
                  />

                </div>

                <p className="text-[11px] text-gray-400 mt-2">
                  Leave empty if you don't want to change your email.
                </p>

              </div>

              {/* NEW PASSWORD */}
              <div className="mb-6">

                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  New Password
                </label>

                <div className="relative">

                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <FaKey />
                  </div>

                  <input
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    name="newPassword"
                    value={form.newPassword}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[var(--color-primary)] focus:ring-4 focus:ring-orange-100 outline-none text-sm transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword(
                        !showNewPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showNewPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>

                </div>

                <div className="flex items-center justify-between mt-2">

                  <p className="text-[11px] text-gray-400">
                    Minimum 6 characters.
                  </p>

                  {form.newPassword && (
                    <PasswordStrength
                      password={form.newPassword}
                    />
                  )}

                </div>

              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={saving}
                className="w-full h-12 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-sm font-bold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
              >

                {saving ? (
                  <>
                    <FaSyncAlt className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <FaSave />
                    Update Account
                  </>
                )}

              </button>

              <div className="mt-4 flex items-start gap-2 text-[11px] text-gray-400">

                <FaShieldAlt className="mt-0.5 shrink-0" />

                <p>
                  Your current password is required before changing
                  your email or password.
                </p>

              </div>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

// =============================================================
// INFO ITEM
// =============================================================
function InfoItem({
  label,
  value,
  capitalize = false,
}) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={`mt-1.5 text-sm font-semibold text-gray-900 ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

// =============================================================
// PASSWORD STRENGTH
// =============================================================
function PasswordStrength({ password }) {
  let strength = "Weak";
  let className = "text-red-500";

  if (password.length >= 10) {
    strength = "Strong";
    className = "text-emerald-600";
  } else if (password.length >= 6) {
    strength = "Good";
    className = "text-amber-600";
  }

  return (
    <span className={`text-[11px] font-semibold ${className}`}>
      {strength}
    </span>
  );
}

export default Profile;