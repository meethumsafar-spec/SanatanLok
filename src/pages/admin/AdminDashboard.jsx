import { useCallback, useEffect, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaUsers,
  FaBullhorn,
  FaImages,
  FaFileAlt,
  FaVideo,
  FaRupeeSign,
  FaCheckCircle,
  FaTimesCircle,
  FaPen,
  FaGlobe,
  FaLock,
  FaSyncAlt,
  FaChartLine,
  FaCalendarAlt,
  FaLayerGroup,
} from "react-icons/fa";

function AdminDashboard() {
  const { accessToken } = useAuth();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // =========================================================
  // AUTH
  // =========================================================
  const getAuthHeaders = useCallback(() => {
    const token =
      accessToken ||
      sessionStorage.getItem("accessToken") ||
      localStorage.getItem("token");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  }, [accessToken]);

  // =========================================================
  // FETCH DASHBOARD
  // =========================================================
  const getDashboardSummary = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await axios.get(
          `/admin/dashboard`,
          {
            headers: getAuthHeaders(),
          }
        );

        const dashboardSummary =
          response?.data?.data?.summary ||
          response?.data?.summary;

        if (!dashboardSummary) {
          throw new Error("Dashboard summary not found.");
        }

        setSummary(dashboardSummary);
      } catch (error) {
        console.error("GetDashboardSummary Error:", error);

        setError(
          error?.response?.data?.message ||
            "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [getAuthHeaders]
  );

  // =========================================================
  // FORMATTERS
  // =========================================================
  const formatNumber = (value = 0) => {
    return new Intl.NumberFormat("en-IN").format(
      Number(value) || 0
    );
  };

  const formatCurrency = (value = 0) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  };

  // =========================================================
  // DATA
  // =========================================================
  const users = summary?.users || {};
  const campaigns = summary?.campaigns || {};
  const gallery = summary?.gallery || {};
  const legalDocuments = summary?.legalDocuments || {};
  const videos = summary?.videos || {};

  // =========================================================
  // KPI DATA
  // =========================================================
  const kpis = [
    {
      title: "Total Users",
      value: formatNumber(users.totalUsers),
      subtitle: `${formatNumber(users.totalAdmins)} administrators`,
      icon: FaUsers,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Campaigns",
      value: formatNumber(campaigns.totalCampaigns),
      subtitle: `${formatNumber(campaigns.activeCampaigns)} currently active`,
      icon: FaBullhorn,
      iconBg: "bg-orange-50",
      iconColor: "text-[var(--color-primary)]",
    },
    {
      title: "Gallery",
      value: formatNumber(gallery.totalGalleryItems),
      subtitle: `${formatNumber(gallery.activeGalleryItems)} published items`,
      icon: FaImages,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Videos",
      value: formatNumber(videos.totalVideos),
      subtitle: `${formatNumber(videos.activeVideos)} published videos`,
      icon: FaVideo,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ];

  // =========================================================
  // CAMPAIGN PERCENTAGES
  // =========================================================
  const campaignTotal = Number(campaigns.totalCampaigns) || 0;

  const activePercentage =
    campaignTotal > 0
      ? (Number(campaigns.activeCampaigns || 0) /
          campaignTotal) *
        100
      : 0;

  const completedPercentage =
    campaignTotal > 0
      ? (Number(campaigns.completedCampaigns || 0) /
          campaignTotal) *
        100
      : 0;

  const draftPercentage =
    campaignTotal > 0
      ? (Number(campaigns.draftCampaigns || 0) /
          campaignTotal) *
        100
      : 0;

  const cancelledPercentage =
    campaignTotal > 0
      ? (Number(campaigns.cancelledCampaigns || 0) /
          campaignTotal) *
        100
      : 0;

  // =========================================================
  // INITIAL FETCH
  // =========================================================
  useEffect(() => {
    const fetchSummary = async () => {
      await getDashboardSummary();
    };

    void fetchSummary();
  }, [getDashboardSummary]);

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

          <p className="mt-5 text-sm font-medium text-gray-500">
            Preparing your dashboard...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // EMPTY
  // =========================================================
  if (!summary) {
    return (
      <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 max-w-sm w-full">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center text-xl">
            <FaChartLine />
          </div>

          <h2 className="mt-5 text-lg font-bold text-gray-900">
            Dashboard unavailable
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            We couldn't retrieve the dashboard information.
          </p>

          <button
            onClick={() => getDashboardSummary()}
            className="mt-6 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">

        {/* ===================================================
            HEADER
        ==================================================== */}
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5 mb-7">

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-[0.15em]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Administration
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950 mt-2">
              Dashboard
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Monitor users, campaigns and foundation content from one place.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm text-sm text-gray-500">
              <FaCalendarAlt className="text-gray-400" />
              <span>
                {new Date().toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>

            <button
              type="button"
              onClick={() => getDashboardSummary(true)}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition disabled:opacity-60"
            >
              <FaSyncAlt
                className={refreshing ? "animate-spin" : ""}
              />

              <span className="hidden sm:inline">
                {refreshing ? "Refreshing" : "Refresh"}
              </span>
            </button>

          </div>
        </div>

        {/* ===================================================
            ERROR
        ==================================================== */}
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700 flex items-center justify-between gap-4">
            <span>{error}</span>

            <button
              onClick={() => getDashboardSummary()}
              className="font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* ===================================================
            KPI CARDS
        ==================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

          {kpis.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.07)] transition-all duration-300"
              >
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                      {item.title}
                    </p>

                    <h2 className="text-3xl font-bold text-gray-950 mt-3">
                      {item.value}
                    </h2>

                    <p className="text-xs text-gray-500 mt-2">
                      {item.subtitle}
                    </p>
                  </div>

                  <div
                    className={`w-11 h-11 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center text-base group-hover:scale-110 transition-transform`}
                  >
                    <Icon />
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* ===================================================
            HERO / FUNDRAISING SECTION
        ==================================================== */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-5 mb-6">

          {/* FUNDRAISING */}
          <div className="relative overflow-hidden rounded-3xl bg-gray-950 text-white p-6 sm:p-8">

            {/* decorative shapes */}
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[var(--color-primary)]/20 blur-2xl" />
            <div className="absolute right-20 bottom-[-100px] w-60 h-60 rounded-full bg-orange-400/10 blur-3xl" />

            <div className="relative z-10">

              <div className="flex items-start justify-between">

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-white/80">
                    <FaRupeeSign />
                    Fundraising overview
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-bold mt-6 tracking-tight">
                    {formatCurrency(
                      campaigns.totalAmountRaised
                    )}
                  </h2>

                  <p className="text-sm text-white/50 mt-2">
                    Total amount raised across all campaigns
                  </p>
                </div>

                <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/10 items-center justify-center text-[var(--color-primary-bright)]">
                  <FaChartLine />
                </div>

              </div>

              {/* progress */}
              <div className="mt-9">

                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/50">
                    Active campaigns
                  </span>

                  <span className="font-semibold">
                    {formatNumber(
                      campaigns.activeCampaigns
                    )}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        activePercentage,
                        100
                      )}%`,
                    }}
                  />
                </div>

              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">

                <div>
                  <p className="text-xs text-white/40">
                    Total campaigns
                  </p>

                  <p className="text-xl font-bold mt-1">
                    {formatNumber(
                      campaigns.totalCampaigns
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/40">
                    Completed
                  </p>

                  <p className="text-xl font-bold mt-1">
                    {formatNumber(
                      campaigns.completedCampaigns
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/40">
                    Active
                  </p>

                  <p className="text-xl font-bold mt-1">
                    {formatNumber(
                      campaigns.activeCampaigns
                    )}
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* CAMPAIGN STATUS */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="font-bold text-gray-950">
                  Campaign Status
                </h2>

                <p className="text-xs text-gray-400 mt-1">
                  Current distribution
                </p>
              </div>

              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500">
                <FaLayerGroup />
              </div>

            </div>

            {/* visual bar */}
            <div className="h-3 rounded-full bg-gray-100 overflow-hidden flex mt-7">

              <div
                className="bg-emerald-500"
                style={{
                  width: `${activePercentage}%`,
                }}
              />

              <div
                className="bg-blue-500"
                style={{
                  width: `${completedPercentage}%`,
                }}
              />

              <div
                className="bg-amber-400"
                style={{
                  width: `${draftPercentage}%`,
                }}
              />

              <div
                className="bg-red-400"
                style={{
                  width: `${cancelledPercentage}%`,
                }}
              />

            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-5 mt-7">

              <StatusItem
                icon={FaCheckCircle}
                label="Active"
                value={campaigns.activeCampaigns}
                percentage={activePercentage}
                iconClass="text-emerald-500"
              />

              <StatusItem
                icon={FaCheckCircle}
                label="Completed"
                value={campaigns.completedCampaigns}
                percentage={completedPercentage}
                iconClass="text-blue-500"
              />

              <StatusItem
                icon={FaPen}
                label="Draft"
                value={campaigns.draftCampaigns}
                percentage={draftPercentage}
                iconClass="text-amber-500"
              />

              <StatusItem
                icon={FaTimesCircle}
                label="Cancelled"
                value={campaigns.cancelledCampaigns}
                percentage={cancelledPercentage}
                iconClass="text-red-500"
              />

            </div>

          </div>

        </div>

        {/* ===================================================
            CONTENT MANAGEMENT
        ==================================================== */}
        <div className="mb-6">

          <div className="flex items-end justify-between mb-4">

            <div>
              <h2 className="text-lg font-bold text-gray-950">
                Content Management
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Overview of published and draft resources
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* GALLERY */}
            <ContentCard
              icon={FaImages}
              title="Gallery"
              description="Images and media"
              total={gallery.totalGalleryItems}
              active={gallery.activeGalleryItems}
              draft={gallery.draftGalleryItems}
              iconClass="bg-purple-50 text-purple-600"
            />

            {/* DOCUMENTS */}
            <DocumentCard
              total={legalDocuments.totalDocuments}
              publicDocuments={legalDocuments.publicDocuments}
              privateDocuments={legalDocuments.privateDocuments}
            />

            {/* VIDEOS */}
            <ContentCard
              icon={FaVideo}
              title="Videos"
              description="Video library"
              total={videos.totalVideos}
              active={videos.activeVideos}
              draft={videos.draftVideos}
              iconClass="bg-emerald-50 text-emerald-600"
            />

          </div>

        </div>

        {/* ===================================================
            QUICK INSIGHTS
        ==================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* USER INSIGHT */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FaUsers />
              </div>

              <div>
                <h3 className="font-bold text-gray-950">
                  User Overview
                </h3>

                <p className="text-xs text-gray-400">
                  Registered accounts
                </p>
              </div>

            </div>

            <div className="flex items-end gap-8 mt-7">

              <div>
                <p className="text-xs text-gray-400">
                  Users
                </p>

                <p className="text-3xl font-bold text-gray-950 mt-1">
                  {formatNumber(users.totalUsers)}
                </p>
              </div>

              <div className="pb-1">
                <p className="text-xs text-gray-400">
                  Admins
                </p>

                <p className="text-xl font-bold text-gray-700 mt-1">
                  {formatNumber(users.totalAdmins)}
                </p>
              </div>

            </div>

            <div className="mt-6 h-1.5 bg-gray-100 rounded-full overflow-hidden">

              <div
                className="h-full bg-blue-500 rounded-full"
                style={{
                  width: `${
                    Number(users.totalUsers) +
                      Number(users.totalAdmins) >
                    0
                      ? Math.min(
                          (Number(users.totalUsers) /
                            (Number(users.totalUsers) +
                              Number(users.totalAdmins))) *
                            100,
                          100
                        )
                      : 0
                  }%`,
                }}
              />

            </div>

          </div>

          {/* RESOURCE INSIGHT */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-orange-50 text-[var(--color-primary)] flex items-center justify-center">
                <FaFileAlt />
              </div>

              <div>
                <h3 className="font-bold text-gray-950">
                  Resource Overview
                </h3>

                <p className="text-xs text-gray-400">
                  Foundation resources
                </p>
              </div>

            </div>

            <div className="grid grid-cols-3 gap-4 mt-7">

              <ResourceStat
                icon={FaFileAlt}
                label="Documents"
                value={legalDocuments.totalDocuments}
              />

              <ResourceStat
                icon={FaImages}
                label="Gallery"
                value={gallery.totalGalleryItems}
              />

              <ResourceStat
                icon={FaVideo}
                label="Videos"
                value={videos.totalVideos}
              />

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

// =============================================================
// STATUS ITEM
// =============================================================
function StatusItem({
  icon: Icon,
  label,
  value,
  percentage,
  iconClass,
}) {
  return (
    <div>
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <Icon className={iconClass} />

          <span className="text-sm text-gray-600">
            {label}
          </span>

        </div>

        <span className="text-sm font-bold text-gray-900">
          {value || 0}
        </span>

      </div>

      <p className="text-[11px] text-gray-400 mt-1 ml-5">
        {percentage.toFixed(0)}%
      </p>
    </div>
  );
}

// =============================================================
// CONTENT CARD
// =============================================================
function ContentCard({
  icon: Icon,
  title,
  description,
  total,
  active,
  draft,
  iconClass,
}) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">

          <div
            className={`w-11 h-11 rounded-xl ${iconClass} flex items-center justify-center group-hover:scale-105 transition`}
          >
            <Icon />
          </div>

          <div>
            <h3 className="font-bold text-gray-950">
              {title}
            </h3>

            <p className="text-xs text-gray-400 mt-0.5">
              {description}
            </p>
          </div>

        </div>

        <span className="text-2xl font-bold text-gray-950">
          {total || 0}
        </span>

      </div>

      <div className="flex items-center gap-5 mt-7 pt-5 border-t border-gray-100">

        <div className="flex items-center gap-2">

          <span className="w-2 h-2 rounded-full bg-emerald-500" />

          <span className="text-xs text-gray-500">
            Active
          </span>

          <span className="text-xs font-bold text-gray-900">
            {active || 0}
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="w-2 h-2 rounded-full bg-amber-400" />

          <span className="text-xs text-gray-500">
            Draft
          </span>

          <span className="text-xs font-bold text-gray-900">
            {draft || 0}
          </span>

        </div>

      </div>

    </div>
  );
}

// =============================================================
// DOCUMENT CARD
// =============================================================
function DocumentCard({
  total,
  publicDocuments,
  privateDocuments,
}) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center group-hover:scale-105 transition">
            <FaFileAlt />
          </div>

          <div>
            <h3 className="font-bold text-gray-950">
              Legal Documents
            </h3>

            <p className="text-xs text-gray-400 mt-0.5">
              Document library
            </p>
          </div>

        </div>

        <span className="text-2xl font-bold text-gray-950">
          {total || 0}
        </span>

      </div>

      <div className="flex items-center gap-5 mt-7 pt-5 border-t border-gray-100">

        <div className="flex items-center gap-2">

          <FaGlobe className="text-emerald-500 text-xs" />

          <span className="text-xs text-gray-500">
            Public
          </span>

          <span className="text-xs font-bold text-gray-900">
            {publicDocuments || 0}
          </span>

        </div>

        <div className="flex items-center gap-2">

          <FaLock className="text-gray-400 text-xs" />

          <span className="text-xs text-gray-500">
            Private
          </span>

          <span className="text-xs font-bold text-gray-900">
            {privateDocuments || 0}
          </span>

        </div>

      </div>

    </div>
  );
}

// =============================================================
// RESOURCE STAT
// =============================================================
function ResourceStat({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="text-center">

      <div className="w-9 h-9 mx-auto rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center">
        <Icon className="text-sm" />
      </div>

      <p className="text-xl font-bold text-gray-950 mt-2">
        {value || 0}
      </p>

      <p className="text-[11px] text-gray-400 mt-0.5">
        {label}
      </p>

    </div>
  );
}

export default AdminDashboard;
