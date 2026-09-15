import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import axios from "../../utils/axios";
import Toast from "../../utils/Toast";
import { useAuth } from "../../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle,
  FaIdBadge,
  FaUserShield,
  FaExclamationCircle,
  FaSyncAlt,
  FaLock,
  FaEdit,
  FaPhoneAlt,
  FaCamera,
  FaTimes,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaKey,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Profile() {
  const { accessToken, user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ============================================================
  // EDIT PROFILE
  // ============================================================

  const [showEditProfile, setShowEditProfile] = useState(false);
  const [updatingProfile, setUpdatingProfile] = useState(false);

  const [profileForm, setProfileForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);
  const [profileErrors, setProfileErrors] = useState({});
  const [profileSuccess, setProfileSuccess] = useState("");

  // ============================================================
  // CHANGE PASSWORD
  // ============================================================

  const [showChangePassword, setShowChangePassword] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ============================================================
  // AUTH CHECK
  // ============================================================

  useLayoutEffect(() => {
    if (!accessToken) {
      navigate("/");
    }
  }, [accessToken, navigate]);

  // ============================================================
  // AUTH HEADERS
  // ============================================================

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

  // ============================================================
  // GET PROFILE
  // ============================================================

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/user/profile", {
        headers: getAuthHeaders(),
      });

      const fetchedUser =
        response?.data?.data?.user ||
        response?.data?.user ||
        response?.data?.data;

      if (!fetchedUser) {
        throw new Error("Profile information not found.");
      }

      setProfile(fetchedUser);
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

  // ============================================================
  // INITIAL LOAD
  // ============================================================

  useEffect(() => {
    if (accessToken) {
      fetchProfile();
    }
  }, [accessToken]);

  // ============================================================
  // FULL NAME
  // ============================================================

  const fullName = useMemo(() => {
    if (!profile) return "User";

    return `${profile.firstName || ""} ${
      profile.lastName || ""
    }`.trim() || "User";
  }, [profile]);

  // ============================================================
  // INITIALS
  // ============================================================

  const initials = useMemo(() => {
    if (!profile) return "U";

    const first =
      profile.firstName?.charAt(0) || "";

    const last =
      profile.lastName?.charAt(0) || "";

    return `${first}${last}`.toUpperCase() || "U";
  }, [profile]);

  // ============================================================
  // DATE FORMAT
  // ============================================================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ============================================================
  // OPEN EDIT PROFILE
  // ============================================================

  const openEditProfile = () => {
    setProfileForm({
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      phone: profile?.phone || "",
    });

    setProfileImage(null);
    setProfilePreview(profile?.profile || null);
    setProfileErrors({});
    setProfileSuccess("");

    setShowEditProfile(true);
  };

  // ============================================================
  // CLOSE EDIT PROFILE
  // ============================================================

  const closeEditProfile = () => {
    if (updatingProfile) return;

    setShowEditProfile(false);
    setProfileImage(null);
    setProfilePreview(null);
    setProfileErrors({});
    setProfileSuccess("");
  };

  // ============================================================
  // PROFILE INPUT
  // ============================================================

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (profileErrors[name]) {
      setProfileErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // ============================================================
  // PROFILE IMAGE
  // ============================================================

  const handleProfileImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileErrors((prev) => ({
        ...prev,
        profileImage: "Please select a valid image.",
      }));

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setProfileErrors((prev) => ({
        ...prev,
        profileImage: "Image size must be less than 5MB.",
      }));

      return;
    }

    setProfileImage(file);

    setProfilePreview(URL.createObjectURL(file));

    setProfileErrors((prev) => ({
      ...prev,
      profileImage: "",
    }));
  };

  // ============================================================
  // VALIDATE PROFILE
  // ============================================================

  const validateProfile = () => {
    const newErrors = {};

    const firstName = profileForm.firstName.trim();
    const lastName = profileForm.lastName.trim();
    const phone = profileForm.phone.trim();

    if (!firstName) {
      newErrors.firstName = "First name is required.";
    } else if (firstName.length < 2) {
      newErrors.firstName =
        "First name must be at least 2 characters.";
    } else if (firstName.length > 50) {
      newErrors.firstName =
        "First name cannot exceed 50 characters.";
    }

    if (!lastName) {
      newErrors.lastName = "Last name is required.";
    } else if (lastName.length < 2) {
      newErrors.lastName =
        "Last name must be at least 2 characters.";
    } else if (lastName.length > 50) {
      newErrors.lastName =
        "Last name cannot exceed 50 characters.";
    }

    if (phone) {
      const cleanPhone = phone.replace(/[\s()-]/g, "");

      if (!/^\+?\d{10,13}$/.test(cleanPhone)) {
        newErrors.phone =
          "Please enter a valid phone number.";
      }
    }

    setProfileErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ============================================================
  // UPDATE PROFILE API
  // POST /user/profile
  // ============================================================

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    if (!validateProfile()) {
      return;
    }

    try {
      setUpdatingProfile(true);
      setProfileErrors({});
      setProfileSuccess("");

      const formData = new FormData();

      formData.append(
        "firstName",
        profileForm.firstName.trim()
      );

      formData.append(
        "lastName",
        profileForm.lastName.trim()
      );

      formData.append(
        "phone",
        profileForm.phone.trim()
      );

      if (profileImage) {
        formData.append(
          "profileImage",
          profileImage
        );
      }

      const response = await axios.post(
        "/user/profile",
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const updatedUser =
        response?.data?.data ||
        response?.data?.user;

      if (updatedUser) {
        setProfile((prev) => ({
          ...prev,
          ...updatedUser,
        }));
      } else {
        await fetchProfile();
      }

      setProfileSuccess(
        response?.data?.message ||
          "Profile updated successfully."
      );

      setProfileImage(null);

      setTimeout(() => {
        setShowEditProfile(false);
        setProfileSuccess("");
      }, 1200);
    } catch (error) {
      console.error(
        "Update Profile Error:",
        error
      );

      const message =
        error?.response?.data?.message ||
        "Unable to update your profile.";

      setProfileErrors({
        form: message,
      });
    } finally {
      setUpdatingProfile(false);
    }
  };

  // ============================================================
  // PASSWORD INPUT
  // ============================================================

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // ============================================================
  // OPEN PASSWORD MODAL
  // ============================================================

  const openChangePassword = () => {
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordErrors({});
    setPasswordSuccess("");

    setShowChangePassword(true);
  };

  // ============================================================
  // CLOSE PASSWORD MODAL
  // ============================================================

  const closeChangePassword = () => {
    if (changingPassword) return;

    setShowChangePassword(false);

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordErrors({});
    setPasswordSuccess("");
  };

  // ============================================================
  // VALIDATE PASSWORD
  // ============================================================

  const validatePassword = () => {
    const newErrors = {};

    if (!passwordForm.currentPassword) {
      newErrors.currentPassword =
        "Current password is required.";
    }

    if (!passwordForm.newPassword) {
      newErrors.newPassword =
        "New password is required.";
    } else if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword =
        "New password must be at least 6 characters.";
    } else if (passwordForm.newPassword.length > 200) {
      newErrors.newPassword =
        "New password cannot exceed 200 characters.";
    }

    if (!passwordForm.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your new password.";
    } else if (
      passwordForm.newPassword !==
      passwordForm.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    if (
      passwordForm.currentPassword &&
      passwordForm.newPassword &&
      passwordForm.currentPassword ===
        passwordForm.newPassword
    ) {
      newErrors.newPassword =
        "New password must be different from current password.";
    }

    setPasswordErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ============================================================
  // CHANGE PASSWORD API
  // POST /user/password
  // ============================================================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!validatePassword()) {
      return;
    }

    try {
      setChangingPassword(true);
      setPasswordErrors({});
      setPasswordSuccess("");

      const response = await axios.post(
        "/user/password",
        {
          currentPassword:
            passwordForm.currentPassword,

          newPassword:
            passwordForm.newPassword,

          confirmPassword:
            passwordForm.confirmPassword,
        },
        {
          headers: getAuthHeaders(),
        }
      );

      setPasswordSuccess(
        response?.data?.message ||
          "Password changed successfully."
      );

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        setShowChangePassword(false);
        setPasswordSuccess("");
      }, 1500);
    } catch (error) {
      console.error(
        "Change Password Error:",
        error
      );

      setPasswordErrors({
        form:
          error?.response?.data?.message ||
          "Unable to change your password.",
      });
    } finally {
      setChangingPassword(false);
    }
  };

  const [membershipCard, setMembershipCard] = useState(null);
  const [loadingMembershipCard, setLoadingMembershipCard] = useState(false);
  const generateMembershipCard = async () => {
    try {
      setLoadingMembershipCard(true);

      const apiRes = await axios.post(
        "/user/membership-card",
        {},
        { headers: getAuthHeaders() }
      );

      const { success, message, data } = apiRes?.data || {};

      if (!success) {
        Toast.error(message || "Unable to generate membership card.");
        return;
      }

      const imageBase64 = data?.imageBase64;
      if (!imageBase64) {
        Toast.error("Membership card image not received.");
        return;
      }

      // Save state if needed
      setMembershipCard(imageBase64);

      // Format Base64 data URL if prefix is missing
      const formattedBase64 = imageBase64.startsWith("data:")
        ? imageBase64
        : `data:image/jpeg;base64,${imageBase64}`;

      // Convert Base64 directly to Blob to safely support large files
      const res = await fetch(formattedBase64);
      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      // Create anchor and initiate download
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = data?.fileName || "membership-card.jpg";
      document.body.appendChild(link);

      try {
        link.click();
        Toast.success("Membership card downloaded successfully.");
      } finally {
        // Ensure element removal and memory cleanup always occur
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);
      }
    } catch (error) {
      console.error("Generate Membership Card Error:", error);
      Toast.error(
        error?.response?.data?.message || "Unable to generate membership card."
      );
    } finally {
      setLoadingMembershipCard(false);
    }
  };

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <>
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center bg-[var(--color-blue-bg)] px-6">
          <div className="text-center">
            <div className="relative mx-auto h-14 w-14">
              <div className="absolute inset-0 rounded-full border-4 border-gray-200" />

              <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[var(--color-primary)]" />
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

  // ============================================================
  // ERROR
  // ============================================================

  if (!profile) {
    return (
      <>
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center bg-[var(--color-blue-bg)] px-6">
          <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-lg">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <FaExclamationCircle className="text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              Unable to load profile
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {error ||
                "Something went wrong while loading your profile."}
            </p>

            <button
              onClick={fetchProfile}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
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

      <main className="min-h-screen bg-[var(--color-blue-bg)] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          {/* =====================================================
              PROFILE HERO
          ====================================================== */}

          <div className="relative mb-6 overflow-hidden rounded-3xl bg-[var(--color-nav)] shadow-xl">

            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />

            <div className="absolute -bottom-40 right-32 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10">

              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                {/* AVATAR */}

                <div className="relative shrink-0">

                  {profile.profile ? (
                    <img
                      src={profile.profile}
                      alt={fullName}
                      className="h-24 w-24 rounded-3xl border-4 border-white/10 object-cover shadow-xl sm:h-28 sm:w-28"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white/10 bg-[var(--color-primary)] text-3xl font-bold text-white shadow-xl sm:h-28 sm:w-28 sm:text-4xl">
                      {initials}
                    </div>
                  )}

                  {profile.isVerified && (
                    <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-xl border-4 border-[var(--color-nav)] bg-emerald-500 text-xs text-white">
                      <FaCheckCircle />
                    </div>
                  )}

                </div>

                {/* USER INFORMATION */}

                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-3">

                    <h2 className="break-words text-2xl font-bold text-white sm:text-3xl">
                      {fullName}
                    </h2>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-primary-bright)]">
                      <FaUserShield />

                      {profile.role === "user"
                        ? "Member"
                        : profile.role || "User"}
                    </span>

                  </div>

                  <p className="mt-2 break-all text-sm text-white/60">
                    {profile.email}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">

                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <FaIdBadge />

                      <span>
                        Member ID:{" "}
                        {profile.memberId || "—"}
                      </span>
                    </div>

                    {profile.isVerified && (
                      <div className="flex items-center gap-2 text-xs text-emerald-400">
                        <FaCheckCircle />
                        Verified account
                      </div>
                    )}

                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
                    <button
                      type="button"
                      onClick={generateMembershipCard}
                      disabled={loadingMembershipCard}
                      className="text-sm font-semibold text-[var(--color-primary)] underline transition-all duration-200 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loadingMembershipCard ? "Generating..." : "Generate Membership Card"}
                    </button>
                  </div>

                </div>

                {/* ACTIONS */}

                <div className="flex shrink-0 flex-col gap-2 sm:self-start">

                  <button
                    onClick={openEditProfile}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-nav)] transition hover:bg-gray-100"
                  >
                    <FaEdit />
                    Edit Profile
                  </button>

                  <button
                    onClick={openChangePassword}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <FaLock />
                    Change Password
                  </button>

                </div>

              </div>
            </div>
          </div>

          {/* =====================================================
              MAIN CONTENT
          ====================================================== */}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr]">

            {/* ACCOUNT INFORMATION */}

            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]">

              <div className="border-b border-gray-100 p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <FaUser />
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-950">
                      Account Information
                    </h2>

                    <p className="mt-0.5 text-xs text-gray-400">
                      Your personal account details
                    </p>
                  </div>

                </div>

              </div>

              <div className="p-6">

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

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
                    label="Phone Number"
                    value={profile.phone || "—"}
                  />

                  <InfoItem
                    label="Member ID"
                    value={profile.memberId || "—"}
                  />

                  <InfoItem
                    label="Account Role"
                    value={
                      profile.role === "user"
                        ? "Member"
                        : profile.role || "User"
                    }
                    capitalize
                  />

                </div>

              </div>
            </div>

            {/* ACCOUNT STATUS */}

            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]">

              <div className="border-b border-gray-100 p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[var(--color-primary)]">
                    <FaShieldAlt />
                  </div>

                  <div>
                    <h2 className="font-bold text-gray-950">
                      Account Status
                    </h2>

                    <p className="mt-0.5 text-xs text-gray-400">
                      Security and verification
                    </p>
                  </div>

                </div>

              </div>

              <div className="space-y-4 p-6">

                {/* VERIFICATION */}

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">

                  <div className="flex items-center justify-between gap-4">

                    <div className="flex items-center gap-3">

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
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

                        <p className="mt-0.5 text-xs text-gray-500">
                          {profile.isVerified
                            ? "Your email is verified."
                            : "Your email is not verified."}
                        </p>
                      </div>

                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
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

                {/* ACCOUNT TYPE */}

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <FaUserShield />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Account Type
                      </p>

                      <p className="mt-0.5 text-xs capitalize text-gray-500">
                        {profile.role === "user"
                          ? "Member"
                          : profile.role || "User"}{" "}
                        account
                      </p>
                    </div>

                  </div>
                </div>

                {/* SECURITY */}

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                      <FaLock />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        Account Secure
                      </p>

                      <p className="mt-0.5 text-xs text-emerald-700">
                        Your account information is protected.
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* EMAIL CARD */}

          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[var(--color-primary)]">
                  <FaEnvelope />
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Registered Email
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold text-gray-900 sm:text-base">
                    {profile.email}
                  </p>

                </div>
              </div>

              {profile.isVerified && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                  <FaCheckCircle />
                  Verified Email
                </span>
              )}

            </div>
          </div>

        </div>
      </main>

      <Footer />

      {/* ==========================================================
          EDIT PROFILE MODAL
      ========================================================== */}

      {showEditProfile && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeEditProfile();
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Edit Profile
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update your personal information
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditProfile}
                disabled={updatingProfile}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
              >
                <FaTimes />
              </button>

            </div>

            <form
              onSubmit={handleUpdateProfile}
              className="p-6"
              noValidate
            >

              {/* FORM ERROR */}

              {profileErrors.form && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {profileErrors.form}
                </div>
              )}

              {/* SUCCESS */}

              {profileSuccess && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <FaCheckCircle />
                  {profileSuccess}
                </div>
              )}

              {/* PROFILE IMAGE */}

              <div className="mb-6 flex flex-col items-center">

                <div className="relative">

                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Profile preview"
                      className="h-24 w-24 rounded-3xl object-cover shadow-lg"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[var(--color-primary)] text-3xl font-bold text-white shadow-lg">
                      {initials}
                    </div>
                  )}

                  <label
                    htmlFor="profileImage"
                    className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-4 border-white bg-[var(--color-primary)] text-sm text-white shadow-lg transition hover:bg-[var(--color-primary-dark)]"
                  >
                    <FaCamera />

                    <input
                      id="profileImage"
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImage}
                      className="hidden"
                      disabled={updatingProfile}
                    />
                  </label>

                </div>

                <p className="mt-3 text-xs text-gray-400">
                  JPG, PNG or WEBP · Max 5MB
                </p>

                {profileErrors.profileImage && (
                  <p className="mt-1 text-xs font-medium text-red-500">
                    {profileErrors.profileImage}
                  </p>
                )}

              </div>

              {/* FIRST + LAST NAME */}

              <div className="grid gap-4 sm:grid-cols-2">

                <FormField
                  label="First Name"
                  name="firstName"
                  value={profileForm.firstName}
                  onChange={handleProfileChange}
                  error={profileErrors.firstName}
                  disabled={updatingProfile}
                  placeholder="First name"
                />

                <FormField
                  label="Last Name"
                  name="lastName"
                  value={profileForm.lastName}
                  onChange={handleProfileChange}
                  error={profileErrors.lastName}
                  disabled={updatingProfile}
                  placeholder="Last name"
                />

              </div>

              {/* PHONE */}

              <div className="mt-4">

                <FormField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={profileForm.phone}
                  onChange={handleProfileChange}
                  error={profileErrors.phone}
                  disabled={updatingProfile}
                  placeholder="Phone number"
                  icon={<FaPhoneAlt />}
                />

              </div>

              {/* EMAIL READ ONLY */}

              <div className="mt-4">

                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Email Address
                </label>

                <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-gray-100 px-4 text-sm text-gray-500">
                  <FaEnvelope className="shrink-0" />

                  <span className="break-all">
                    {profile.email}
                  </span>
                </div>

                <p className="mt-1.5 text-[11px] text-gray-400">
                  Email address cannot be changed here.
                </p>

              </div>

              {/* BUTTONS */}

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeEditProfile}
                  disabled={updatingProfile}
                  className="h-12 rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updatingProfile}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-7 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updatingProfile ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Save Changes
                    </>
                  )}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* ==========================================================
          CHANGE PASSWORD MODAL
      ========================================================== */}

      {showChangePassword && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeChangePassword();
            }
          }}
        >
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[var(--color-primary)]">
                  <FaKey />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Change Password
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Keep your account secure
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={closeChangePassword}
                disabled={changingPassword}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
              >
                <FaTimes />
              </button>

            </div>

            <form
              onSubmit={handleChangePassword}
              className="p-6"
              noValidate
            >

              {/* ERROR */}

              {passwordErrors.form && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {passwordErrors.form}
                </div>
              )}

              {/* SUCCESS */}

              {passwordSuccess && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <FaCheckCircle />
                  {passwordSuccess}
                </div>
              )}

              {/* CURRENT PASSWORD */}

              <PasswordField
                label="Current Password"
                name="currentPassword"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                error={passwordErrors.currentPassword}
                disabled={changingPassword}
                show={showCurrentPassword}
                setShow={setShowCurrentPassword}
              />

              {/* NEW PASSWORD */}

              <div className="mt-4">

                <PasswordField
                  label="New Password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  error={passwordErrors.newPassword}
                  disabled={changingPassword}
                  show={showNewPassword}
                  setShow={setShowNewPassword}
                />

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="mt-4">

                <PasswordField
                  label="Confirm New Password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  error={passwordErrors.confirmPassword}
                  disabled={changingPassword}
                  show={showConfirmPassword}
                  setShow={setShowConfirmPassword}
                />

              </div>

              <p className="mt-4 text-xs leading-5 text-gray-400">
                Your new password must contain at least 6
                characters and should be different from your
                current password.
              </p>

              {/* BUTTONS */}

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeChangePassword}
                  disabled={changingPassword}
                  className="h-12 rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={changingPassword}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-7 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {changingPassword ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <FaLock />
                      Change Password
                    </>
                  )}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}

// =============================================================
// FORM FIELD
// =============================================================

function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  disabled,
  placeholder,
  icon,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
        {label}
      </label>

      <div className="relative">

        {icon && (
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            h-12
            w-full
            rounded-xl
            border
            bg-gray-50
            text-sm
            text-gray-900
            outline-none
            transition
            placeholder:text-gray-400
            disabled:cursor-not-allowed
            disabled:opacity-60
            ${
              icon
                ? "pl-10 pr-4"
                : "px-4"
            }
            ${
              error
                ? "border-red-400 bg-red-50 focus:border-red-500"
                : "border-gray-200 focus:border-[var(--color-primary)] focus:bg-white"
            }
          `}
        />
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

// =============================================================
// PASSWORD FIELD
// =============================================================

function PasswordField({
  label,
  name,
  value,
  onChange,
  error,
  disabled,
  show,
  setShow,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
        {label}
      </label>

      <div className="relative">

        <input
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={label}
          autoComplete="off"
          className={`
            h-12
            w-full
            rounded-xl
            border
            bg-gray-50
            px-4
            pr-12
            text-sm
            text-gray-900
            outline-none
            transition
            placeholder:text-gray-400
            disabled:cursor-not-allowed
            disabled:opacity-60
            ${
              error
                ? "border-red-400 bg-red-50 focus:border-red-500"
                : "border-gray-200 focus:border-[var(--color-primary)] focus:bg-white"
            }
          `}
        />

        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          disabled={disabled}
          className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center text-gray-400 transition hover:text-[var(--color-primary)]"
        >
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>

      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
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
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={`mt-1.5 break-all text-sm font-semibold text-gray-900 ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export default Profile;