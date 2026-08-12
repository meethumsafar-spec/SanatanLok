import React, { useEffect, useMemo, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSearch,
  FaBullhorn,
  FaCheckCircle,
  FaFileAlt,
  FaStar,
  FaRegStar,
  FaEye,
  FaCloudUploadAlt,
  FaImages,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaExclamationTriangle,
  FaChevronLeft,
  FaChevronRight,
  FaImage,
  FaSave,
} from "react-icons/fa";

function Campaign() {
  const { accessToken } = useAuth();

  // =========================================================
  // AUTH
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
  // STATE
  // =========================================================

  const [campaigns, setCampaigns] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [featuredFilter, setFeaturedFilter] = useState("all");

  // Create / Edit
  const [showModal, setShowModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);

  // Delete campaign
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [campaignToDelete, setCampaignToDelete] = useState(null);

  // Delete gallery image
  const [showImageDeleteModal, setShowImageDeleteModal] =
    useState(false);

  const [imageToDelete, setImageToDelete] = useState(null);
  const [campaignForImageDelete, setCampaignForImageDelete] =
    useState(null);

  // Gallery image modal
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryCampaign, setGalleryCampaign] = useState(null);
  const [additionalImages, setAdditionalImages] = useState([]);

  // Hero + banner image
  const [heroImageFile, setHeroImageFile] = useState(null);
  const [heroImagePreview, setHeroImagePreview] = useState("");

  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState("");

  // Form
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    description: "",
    objectives: [""],
    fundraisingGoal: "",
    startDate: "",
    endDate: "",
    location: "",
    status: "draft",
    featured: false,
  });

  // =========================================================
  // FETCH CAMPAIGNS
  // =========================================================

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/campaign");

      const {data} = response?.data;

      const list =
        data?.campaigns ||
        data?.results ||
        (Array.isArray(data) ? data : []);

      setCampaigns(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Fetch campaigns error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load campaigns."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // =========================================================
  // FORM HELPERS
  // =========================================================

  const resetForm = () => {
    setFormData({
      title: "",
      shortDescription: "",
      description: "",
      objectives: [""],
      fundraisingGoal: "",
      startDate: "",
      endDate: "",
      location: "",
      status: "draft",
      featured: false,
    });

    setHeroImageFile(null);
    setHeroImagePreview("");
    setBannerFile(null);
    setBannerPreview("");
  };

  const openCreateModal = () => {
    setEditingCampaign(null);
    resetForm();

    setError("");
    setSuccess("");

    setShowModal(true);
  };

  const openEditModal = (campaign) => {
    setEditingCampaign(campaign);

    const objectives =
      Array.isArray(campaign?.objectives) &&
      campaign.objectives.length > 0
        ? campaign.objectives
        : [""];

    setFormData({
      title: campaign?.title || "",
      shortDescription: campaign?.shortDescription || "",
      description: campaign?.description || "",
      objectives,
      fundraisingGoal: campaign?.fundraisingGoal ?? "",
      startDate: formatDateForInput(campaign?.startDate),
      endDate: formatDateForInput(campaign?.endDate),
      location: campaign?.location || "",
      status: campaign?.status || "draft",
      featured: Boolean(campaign?.featured),
    });

    setHeroImageFile(null);
    setHeroImagePreview(campaign?.heroImage?.url || "");

    setBannerFile(null);
    setBannerPreview(campaign?.banner?.url || "");

    setError("");
    setSuccess("");

    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingCampaign(null);

    resetForm();
  };

  // =========================================================
  // DATE
  // =========================================================

  const formatDateForInput = (date) => {
    if (!date) return "";

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) return "";

    return d.toISOString().split("T")[0];
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) return "-";

    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================================================
  // FORM INPUT
  // =========================================================

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =========================================================
  // OBJECTIVES
  // =========================================================

  const handleObjectiveChange = (index, value) => {
    setFormData((prev) => {
      const objectives = [...prev.objectives];

      objectives[index] = value;

      return {
        ...prev,
        objectives,
      };
    });
  };

  const addObjective = () => {
    setFormData((prev) => ({
      ...prev,
      objectives: [...prev.objectives, ""],
    }));
  };

  const removeObjective = (index) => {
    setFormData((prev) => {
      const objectives = prev.objectives.filter(
        (_, i) => i !== index
      );

      return {
        ...prev,
        objectives:
          objectives.length > 0 ? objectives : [""],
      };
    });
  };

  // =========================================================
  // BANNER
  // =========================================================

  const handleMediaImageChange = (e, type) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be less than 10 MB.");
      return;
    }

    setError("");

    if (type === "hero") {
      setHeroImageFile(file);
      setHeroImagePreview(URL.createObjectURL(file));
      return;
    }

    setBannerFile(file);
    setBannerPreview(URL.createObjectURL(file));
  };

  // =========================================================
  // VALIDATION
  // =========================================================

  const validateForm = () => {
    if (!formData.title.trim()) {
      return "Campaign title is required.";
    }

    if (!formData.shortDescription.trim()) {
      return "Short description is required.";
    }

    if (!formData.description.trim()) {
      return "Campaign description is required.";
    }

    if (!editingCampaign && !heroImageFile && !bannerFile) {
      return "Please upload a hero image or banner image to create the campaign.";
    }

    if (
      formData.fundraisingGoal === "" ||
      Number(formData.fundraisingGoal) < 0
    ) {
      return "Please enter a valid fundraising goal.";
    }

    if (!formData.startDate) {
      return "Campaign start date is required.";
    }

    if (!formData.endDate) {
      return "Campaign end date is required.";
    }

    if (
      new Date(formData.endDate) <
      new Date(formData.startDate)
    ) {
      return "End date cannot be before start date.";
    }

    return null;
  };

  // =========================================================
  // CREATE / UPDATE
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);

      const data = new FormData();

      data.append("title", formData.title.trim());

      data.append(
        "shortDescription",
        formData.shortDescription.trim()
      );

      data.append(
        "description",
        formData.description.trim()
      );

      const cleanObjectives = formData.objectives
        .map((item) => item.trim())
        .filter(Boolean);

      /*
       * Depending on your controller, JSON string is the
       * safest way to send an array through multipart/form-data.
       */
      data.append(
        "objectives",
        JSON.stringify(cleanObjectives)
      );

      data.append(
        "fundraisingGoal",
        Number(formData.fundraisingGoal)
      );

      data.append("startDate", formData.startDate);
      data.append("endDate", formData.endDate);
      data.append("location", formData.location.trim());
      data.append("status", formData.status);
      data.append("featured", String(formData.featured));

      if (heroImageFile) {
        data.append("heroImage", heroImageFile);
      }

      if (bannerFile) {
        data.append("banner", bannerFile);
      }

      if (editingCampaign?._id) {
        const response = await axios.put(
          `/campaign/${editingCampaign._id}`,
          data,
          {
            headers: {
              ...getAuthHeaders(),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        console.log("Campaign updated:", response?.data);

        setSuccess("Campaign updated successfully.");
      } else {
        const response = await axios.post(
          "/campaign",
          data,
          {
            headers: {
              ...getAuthHeaders(),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        console.log("Campaign created:", response?.data);

        setSuccess("Campaign created successfully.");
      }

      await fetchCampaigns();

      setTimeout(() => {
        closeModal();
        setSuccess("");
      }, 700);
    } catch (err) {
      console.error("Save campaign error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to save campaign."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // DELETE CAMPAIGN
  // =========================================================

  const openDeleteModal = (campaign) => {
    setCampaignToDelete(campaign);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowDeleteModal(false);
    setCampaignToDelete(null);
  };

  const handleDelete = async () => {
    if (!campaignToDelete?._id) return;

    try {
      setDeleting(true);
      setError("");

      await axios.delete(
        `/campaign/${campaignToDelete._id}`,
        {
          headers: getAuthHeaders(),
        }
      );

      setSuccess("Campaign deleted successfully.");

      await fetchCampaigns();

      setTimeout(() => {
        setSuccess("");
      }, 2500);

      closeDeleteModal();
    } catch (err) {
      console.error("Delete campaign error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to delete campaign."
      );
    } finally {
      setDeleting(false);
    }
  };

  // =========================================================
  // STATUS
  // =========================================================

  const updateStatus = async (campaign, status) => {
    if (!campaign?._id) return;

    try {
      setError("");

      await axios.patch(
        `/campaign/${campaign._id}/status`,
        {
          status,
        },
        {
          headers: getAuthHeaders(),
        }
      );

      setSuccess("Campaign status updated.");

      await fetchCampaigns();

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (err) {
      console.error("Status update error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to update campaign status."
      );
    }
  };

  // =========================================================
  // FEATURED
  // =========================================================

  const toggleFeatured = async (campaign) => {
    if (!campaign?._id) return;

    try {
      setError("");

      await axios.patch(
        `/campaign/${campaign._id}/featured`,
        {},
        {
          headers: getAuthHeaders(),
        }
      );

      setSuccess(
        campaign.featured
          ? "Campaign removed from featured."
          : "Campaign marked as featured."
      );

      await fetchCampaigns();

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (err) {
      console.error("Featured update error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to update featured status."
      );
    }
  };

  // =========================================================
  // ADD GALLERY IMAGES
  // =========================================================

  const openGalleryModal = (campaign) => {
    setGalleryCampaign(campaign);
    setAdditionalImages([]);
    setShowGalleryModal(true);
  };

  const closeGalleryModal = () => {
    if (imageUploading) return;

    setShowGalleryModal(false);
    setGalleryCampaign(null);
    setAdditionalImages([]);
  };

  const handleAdditionalImages = (e) => {
    const files = Array.from(e.target.files || []);

    if (files.length === 0) return;

    const currentTotal = galleryCampaign?.images?.length || 0;
    const remainingSlots = 10 - currentTotal;

    if (remainingSlots <= 0) {
      setError("This campaign already has 10 images. Delete one to add another.");
      return;
    }

    if (files.length > remainingSlots) {
      setError(
        `You can upload only ${remainingSlots} more image${
          remainingSlots === 1 ? "" : "s"
        } for this campaign.`
      );
      return;
    }

    const invalidFile = files.find(
      (file) => !file.type.startsWith("image/")
    );

    if (invalidFile) {
      setError("Only image files are allowed.");
      return;
    }

    const oversized = files.find(
      (file) => file.size > 10 * 1024 * 1024
    );

    if (oversized) {
      setError("Each image must be less than 10 MB.");
      return;
    }

    setError("");
    setAdditionalImages(files);
  };

  const uploadGalleryImages = async () => {
    if (!galleryCampaign?._id) return;

    if (additionalImages.length === 0) {
      setError("Please select at least one image.");
      return;
    }

    const currentTotal = galleryCampaign?.images?.length || 0;

    if (currentTotal + additionalImages.length > 10) {
      setError(
        `You can upload up to ${10 - currentTotal} more image${
          10 - currentTotal === 1 ? "" : "s"
        } for this campaign.`
      );
      return;
    }

    try {
      setImageUploading(true);
      setError("");

      const data = new FormData();

      additionalImages.forEach((file) => {
        data.append("images", file);
      });

      await axios.post(
        `/campaign/${galleryCampaign._id}/images`,
        data,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setSuccess("Gallery images added successfully.");

      await fetchCampaigns();

      /*
       * Refresh campaign object in modal
       */
      const response = await axios.get(
        `/campaign/${galleryCampaign._id}`
      );

      const updated =
        response?.data?.data ||
        response?.data?.campaign ||
        response?.data;

      setGalleryCampaign(updated);

      setAdditionalImages([]);

      setTimeout(() => {
        setSuccess("");
      }, 2500);
    } catch (err) {
      console.error("Add campaign images error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to upload gallery images."
      );
    } finally {
      setImageUploading(false);
    }
  };

  // =========================================================
  // DELETE GALLERY IMAGE
  // =========================================================

  const openImageDeleteModal = (campaign, image) => {
    setCampaignForImageDelete(campaign);
    setImageToDelete(image);
    setShowImageDeleteModal(true);
  };

  const closeImageDeleteModal = () => {
    if (deleting) return;

    setShowImageDeleteModal(false);
    setImageToDelete(null);
    setCampaignForImageDelete(null);
  };

  const handleDeleteGalleryImage = async () => {
    if (
      !campaignForImageDelete?._id ||
      !imageToDelete?._id
    ) {
      return;
    }

    try {
      setDeleting(true);
      setError("");

      await axios.delete(
        `/campaign/${campaignForImageDelete._id}/images/${imageToDelete._id}`,
        {
          headers: getAuthHeaders(),
        }
      );

      setSuccess("Gallery image deleted successfully.");

      await fetchCampaigns();

      /*
       * Refresh campaign
       */
      const response = await axios.get(
        `/campaign/${campaignForImageDelete._id}`
      );

      const updated =
        response?.data?.data ||
        response?.data?.campaign ||
        response?.data;

      setGalleryCampaign(updated);

      setTimeout(() => {
        setSuccess("");
      }, 2000);

      closeImageDeleteModal();
    } catch (err) {
      console.error("Delete campaign image error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to delete gallery image."
      );
    } finally {
      setDeleting(false);
    }
  };

  // =========================================================
  // FILTER
  // =========================================================

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        !search ||
        campaign?.title
          ?.toLowerCase()
          .includes(searchText) ||
        campaign?.shortDescription
          ?.toLowerCase()
          .includes(searchText) ||
        campaign?.location
          ?.toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        campaign?.status === statusFilter;

      const matchesFeatured =
        featuredFilter === "all" ||
        (featuredFilter === "featured" &&
          campaign?.featured === true) ||
        (featuredFilter === "normal" &&
          campaign?.featured !== true);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesFeatured
      );
    });
  }, [
    campaigns,
    search,
    statusFilter,
    featuredFilter,
  ]);

  // =========================================================
  // STATS
  // =========================================================

  const totalCampaigns = campaigns.length;

  const activeCampaigns = campaigns.filter(
    (item) => item.status === "active"
  ).length;

  const draftCampaigns = campaigns.filter(
    (item) => item.status === "draft"
  ).length;

  const completedCampaigns = campaigns.filter(
    (item) => item.status === "completed"
  ).length;

  // =========================================================
  // MONEY
  // =========================================================

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(value || 0));
  };

  // =========================================================
  // PROGRESS
  // =========================================================

  const getProgress = (campaign) => {
    if (campaign?.progressPercentage !== undefined) {
      return Number(campaign.progressPercentage);
    }

    const goal = Number(campaign?.fundraisingGoal || 0);
    const raised = Number(campaign?.amountRaised || 0);

    if (!goal) return 0;

    return Math.min(
      Math.round((raised / goal) * 100),
      100
    );
  };

  // =========================================================
  // STATUS COLOR
  // =========================================================

  const getStatusClass = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";

      case "completed":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  // =========================================================
  // JSX
  // =========================================================

  return (
    <>
     <style>{`
        .modal-scrollbar-hidden {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .modal-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <FaBullhorn size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                  Campaigns
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Create and manage fundraising campaigns.
                </p>
              </div>

            </div>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 active:scale-95"
          >
            <FaPlus />
            Create Campaign
          </button>

        </div>

        {/* =====================================================
            ALERT
        ====================================================== */}

        {error && !showModal && !showGalleryModal && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">

            <FaExclamationTriangle className="mt-0.5 shrink-0" />

            <div className="flex-1 text-sm font-medium">
              {error}
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-red-500 hover:text-red-700"
            >
              <FaTimes />
            </button>

          </div>
        )}

        {success && !showModal && !showGalleryModal && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">

            <FaCheckCircle />

            <span className="text-sm font-medium">
              {success}
            </span>

          </div>
        )}

        {/* =====================================================
            STATS
        ====================================================== */}

        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <p className="text-sm font-semibold text-slate-500">
              Total
            </p>

            <div className="mt-2 flex items-center justify-between">

              <h2 className="text-3xl font-black text-slate-900">
                {totalCampaigns}
              </h2>

              <FaBullhorn className="text-blue-500" />

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <p className="text-sm font-semibold text-slate-500">
              Active
            </p>

            <div className="mt-2 flex items-center justify-between">

              <h2 className="text-3xl font-black text-green-600">
                {activeCampaigns}
              </h2>

              <FaCheckCircle className="text-green-500" />

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <p className="text-sm font-semibold text-slate-500">
              Draft
            </p>

            <div className="mt-2 flex items-center justify-between">

              <h2 className="text-3xl font-black text-amber-600">
                {draftCampaigns}
              </h2>

              <FaFileAlt className="text-amber-500" />

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <p className="text-sm font-semibold text-slate-500">
              Completed
            </p>

            <div className="mt-2 flex items-center justify-between">

              <h2 className="text-3xl font-black text-blue-600">
                {completedCampaigns}
              </h2>

              <FaCheckCircle className="text-blue-500" />

            </div>

          </div>

        </div>

        {/* =====================================================
            FILTERS
        ====================================================== */}

        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

            <div className="relative w-full xl:max-w-md">

              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search campaigns..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />

            </div>

            <div className="flex flex-wrap items-center gap-2">

              {[
                ["all", "All"],
                ["draft", "Draft"],
                ["active", "Active"],
                ["completed", "Completed"],
                ["cancelled", "Cancelled"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStatusFilter(value)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    statusFilter === value
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}

              <select
                value={featuredFilter}
                onChange={(e) =>
                  setFeaturedFilter(e.target.value)
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 outline-none"
              >
                <option value="all">All Featured</option>
                <option value="featured">Featured</option>
                <option value="normal">Not Featured</option>
              </select>

            </div>

          </div>

        </div>

        {/* =====================================================
            LOADING
        ====================================================== */}

        {loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >

                <div className="aspect-video animate-pulse bg-slate-200" />

                <div className="space-y-3 p-5">

                  <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />

                  <div className="h-4 w-full animate-pulse rounded bg-slate-200" />

                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />

                </div>

              </div>
            ))}

          </div>
        )}

        {/* =====================================================
            EMPTY
        ====================================================== */}

        {!loading && filteredCampaigns.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <FaBullhorn size={25} />
            </div>

            <h3 className="text-xl font-black text-slate-900">
              No campaigns found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {search
                ? "No campaigns match your search."
                : "You haven't created any campaigns yet."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                <FaPlus />
                Create Your First Campaign
              </button>
            )}

          </div>
        )}

        {/* =====================================================
            CAMPAIGN CARDS
        ====================================================== */}

        {!loading && filteredCampaigns.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {filteredCampaigns.map((campaign) => {

              const progress = getProgress(campaign);

              return (
                <div
                  key={campaign?._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* BANNER */}

                  <div className="relative aspect-video overflow-hidden bg-slate-100">

                    {campaign?.banner?.url ? (
                      <img
                        src={campaign.banner.url}
                        alt={campaign.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <FaImage size={50} />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                    {/* Featured */}

                    <button
                      type="button"
                      onClick={() =>
                        toggleFeatured(campaign)
                      }
                      className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-amber-500 shadow-lg backdrop-blur transition hover:scale-110"
                      title={
                        campaign.featured
                          ? "Remove featured"
                          : "Mark featured"
                      }
                    >
                      {campaign.featured ? (
                        <FaStar />
                      ) : (
                        <FaRegStar />
                      )}
                    </button>

                    {/* Status */}

                    <div className="absolute right-3 top-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize shadow-lg ${getStatusClass(
                          campaign.status
                        )}`}
                      >
                        {campaign.status}
                      </span>
                    </div>

                    {/* Title on image */}

                    <div className="absolute bottom-4 left-4 right-4">

                      <h2 className="line-clamp-2 text-xl font-black text-white">
                        {campaign.title}
                      </h2>

                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="p-5">

                    <p className="line-clamp-2 text-sm leading-6 text-slate-500">
                      {campaign.shortDescription}
                    </p>

                    {/* Location */}

                    {campaign.location && (
                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">

                        <FaMapMarkerAlt className="text-orange-500" />

                        <span className="truncate">
                          {campaign.location}
                        </span>

                      </div>
                    )}

                    {/* Dates */}

                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">

                      <FaCalendarAlt className="text-orange-500" />

                      <span>
                        {formatDate(campaign.startDate)}
                        {" - "}
                        {formatDate(campaign.endDate)}
                      </span>

                    </div>

                    {/* FUNDRAISING */}

                    <div className="mt-5">

                      <div className="mb-2 flex items-center justify-between">

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">

                          <FaMoneyBillWave className="text-green-500" />

                          Raised

                        </div>

                        <span className="text-xs font-black text-orange-600">
                          {progress}%
                        </span>

                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                        <div
                          className="h-full rounded-full bg-orange-500 transition-all"
                          style={{
                            width: `${progress}%`,
                          }}
                        />

                      </div>

                      <div className="mt-2 flex justify-between text-xs">

                        <span className="font-bold text-slate-700">
                          {formatCurrency(
                            campaign.amountRaised
                          )}
                        </span>

                        <span className="text-slate-400">
                          Goal{" "}
                          {formatCurrency(
                            campaign.fundraisingGoal
                          )}
                        </span>

                      </div>

                    </div>

                    {/* STATUS SELECT */}

                    <div className="mt-5">

                      <label className="mb-1.5 block text-xs font-bold text-slate-500">
                        Change Status
                      </label>

                      <select
                        value={campaign.status}
                        onChange={(e) =>
                          updateStatus(
                            campaign,
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold capitalize text-slate-700 outline-none focus:border-orange-500"
                      >
                        <option value="draft">
                          Draft
                        </option>

                        <option value="active">
                          Active
                        </option>

                        <option value="completed">
                          Completed
                        </option>

                        <option value="cancelled">
                          Cancelled
                        </option>

                      </select>

                    </div>

                    {/* ACTIONS */}

                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">

                      <button
                        type="button"
                        onClick={() =>
                          openEditModal(campaign)
                        }
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-2 py-2.5 text-xs font-bold text-blue-600 transition hover:bg-blue-100"
                      >
                        <FaEdit />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openGalleryModal(campaign)
                        }
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-purple-50 px-2 py-2.5 text-xs font-bold text-purple-600 transition hover:bg-purple-100"
                      >
                        <FaImages />
                        Gallery
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openDeleteModal(campaign)
                        }
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-red-50 px-2 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
                      >
                        <FaTrash />
                        Delete
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

      {/* =======================================================
          CREATE / EDIT MODAL
      ======================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">

              <div>

                <h2 className="text-xl font-black text-slate-900">
                  {editingCampaign
                    ? "Edit Campaign"
                    : "Create Campaign"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingCampaign
                    ? "Update campaign information."
                    : "Create a new fundraising campaign."}
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                <FaTimes />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              {/* ERROR */}

              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                  <FaExclamationTriangle className="mt-0.5 shrink-0" />

                  <span>{error}</span>

                </div>
              )}

              {/* PRIMARY MEDIA */}

              <div className="mb-6 grid gap-5 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Hero Image
                    {!editingCampaign && (
                      <span className="text-red-500">
                        {" "}*
                      </span>
                    )}
                  </label>

                  <label className="group relative block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-orange-400">

                    {heroImagePreview ? (
                      <div className="relative aspect-[16/9]">

                        <img
                          src={heroImagePreview}
                          alt="Campaign hero preview"
                          className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">

                          <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-800">
                            Change Hero Image
                          </span>

                        </div>

                      </div>
                    ) : (
                      <div className="flex min-h-[200px] flex-col items-center justify-center">

                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                          <FaCloudUploadAlt size={25} />
                        </div>

                        <p className="text-sm font-bold text-slate-700">
                          Upload hero image
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          JPG, PNG, WEBP up to 10 MB
                        </p>

                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleMediaImageChange(e, "hero")}
                      className="hidden"
                    />

                  </label>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Banner Image
                  </label>

                  <label className="group relative block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-orange-400">

                    {bannerPreview ? (
                      <div className="relative aspect-[16/9]">

                        <img
                          src={bannerPreview}
                          alt="Campaign banner preview"
                          className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">

                          <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-800">
                            Change Banner Image
                          </span>

                        </div>

                      </div>
                    ) : (
                      <div className="flex min-h-[200px] flex-col items-center justify-center">

                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-500">
                          <FaCloudUploadAlt size={25} />
                        </div>

                        <p className="text-sm font-bold text-slate-700">
                          Upload banner image
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          JPG, PNG, WEBP up to 10 MB
                        </p>

                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleMediaImageChange(e, "banner")}
                      className="hidden"
                    />

                  </label>

                </div>

              </div>

              {/* TITLE */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Campaign Title
                  <span className="text-red-500">
                    {" "}*
                  </span>
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  maxLength={200}
                  placeholder="Education For Every Child"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.title.length}/200
                </div>

              </div>

              {/* SHORT DESCRIPTION */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Short Description
                  <span className="text-red-500">
                    {" "}*
                  </span>
                </label>

                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleInputChange}
                  maxLength={500}
                  rows={3}
                  placeholder="Short description shown on campaign cards."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.shortDescription.length}/500
                </div>

              </div>

              {/* DESCRIPTION */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Full Description
                  <span className="text-red-500">
                    {" "}*
                  </span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  maxLength={10000}
                  rows={7}
                  placeholder="Write complete campaign description..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.description.length}/10000
                </div>

              </div>

              {/* OBJECTIVES */}

              <div className="mb-6">

                <div className="mb-2 flex items-center justify-between">

                  <label className="text-sm font-bold text-slate-700">
                    Campaign Objectives
                  </label>

                  <button
                    type="button"
                    onClick={addObjective}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600 hover:bg-orange-100"
                  >
                    <FaPlus />
                    Add Objective
                  </button>

                </div>

                <div className="space-y-3">

                  {formData.objectives.map(
                    (objective, index) => (
                      <div
                        key={index}
                        className="flex gap-2"
                      >

                        <input
                          type="text"
                          value={objective}
                          onChange={(e) =>
                            handleObjectiveChange(
                              index,
                              e.target.value
                            )
                          }
                          maxLength={500}
                          placeholder={`Objective ${index + 1}`}
                          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:bg-white"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            removeObjective(index)
                          }
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100"
                        >
                          <FaTrash />
                        </button>

                      </div>
                    )
                  )}

                </div>

              </div>

              {/* MONEY / LOCATION */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Fundraising Goal
                    <span className="text-red-500">
                      {" "}*
                    </span>
                  </label>

                  <div className="relative">

                    <FaMoneyBillWave className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />

                    <input
                      type="number"
                      name="fundraisingGoal"
                      value={formData.fundraisingGoal}
                      onChange={handleInputChange}
                      min="0"
                      step="1"
                      placeholder="100000"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-500 focus:bg-white"
                    />

                  </div>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Location
                  </label>

                  <div className="relative">

                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      maxLength={300}
                      placeholder="Delhi, India"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-500 focus:bg-white"
                    />

                  </div>

                </div>

              </div>

              {/* DATES */}

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Start Date
                    <span className="text-red-500">
                      {" "}*
                    </span>
                  </label>

                  <div className="relative">

                    <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-500 focus:bg-white"
                    />

                  </div>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    End Date
                    <span className="text-red-500">
                      {" "}*
                    </span>
                  </label>

                  <div className="relative">

                    <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-500 focus:bg-white"
                    />

                  </div>

                </div>

              </div>

              {/* STATUS / FEATURED */}

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold capitalize outline-none focus:border-orange-500 focus:bg-white"
                  >
                    <option value="draft">
                      Draft
                    </option>

                    <option value="active">
                      Active
                    </option>

                    <option value="completed">
                      Completed
                    </option>

                    <option value="cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Featured Campaign
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        featured: !prev.featured,
                      }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 transition ${
                      formData.featured
                        ? "border-amber-300 bg-amber-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >

                    <div className="flex items-center gap-2">

                      {formData.featured ? (
                        <FaStar className="text-amber-500" />
                      ) : (
                        <FaRegStar className="text-slate-400" />
                      )}

                      <span className="text-sm font-bold text-slate-700">
                        {formData.featured
                          ? "Featured"
                          : "Not Featured"}
                      </span>

                    </div>

                    <span
                      className={`h-5 w-10 rounded-full p-1 transition ${
                        formData.featured
                          ? "bg-amber-500"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`block h-3 w-3 rounded-full bg-white transition ${
                          formData.featured
                            ? "translate-x-5"
                            : "translate-x-0"
                        }`}
                      />
                    </span>

                  </button>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      {editingCampaign ? (
                        <FaSave />
                      ) : (
                        <FaPlus />
                      )}

                      {editingCampaign
                        ? "Update Campaign"
                        : "Create Campaign"}
                    </>
                  )}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =======================================================
          GALLERY MODAL
      ======================================================== */}

      {showGalleryModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden max-h-[95vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">

              <div>

                <h2 className="text-xl font-black text-slate-900">
                  Campaign Gallery
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {galleryCampaign?.title}
                </p>

              </div>

              <button
                type="button"
                onClick={closeGalleryModal}
                disabled={imageUploading}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                <FaTimes />
              </button>

            </div>

            <div className="p-6">

              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                  <FaExclamationTriangle />

                  <span>{error}</span>

                </div>
              )}

              {/* UPLOAD */}

              <div className="mb-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                <h3 className="mb-3 text-sm font-black text-slate-800">
                  Add Gallery Images
                </h3>

                <div className="flex flex-col gap-4 md:flex-row md:items-center">

                  <label className="flex flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-white px-5 py-6 text-sm font-bold text-slate-600 transition hover:border-orange-400 hover:text-orange-600">

                    <FaCloudUploadAlt
                      className="text-orange-500"
                      size={22}
                    />

                    {additionalImages.length > 0
                      ? `${additionalImages.length} image(s) selected`
                      : `Select up to ${Math.max(10 - (galleryCampaign?.images?.length || 0), 0)} images`}

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleAdditionalImages}
                      className="hidden"
                    />

                  </label>

                  <button
                    type="button"
                    onClick={uploadGalleryImages}
                    disabled={
                      imageUploading ||
                      additionalImages.length === 0
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >

                    {imageUploading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <FaCloudUploadAlt />
                        Upload Images
                      </>
                    )}

                  </button>

                </div>

              </div>

              {/* CURRENT IMAGES */}

              <div>

                <div className="mb-4 flex items-center justify-between">

                  <h3 className="text-lg font-black text-slate-900">
                    Existing Images
                  </h3>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                    {galleryCampaign?.images?.length || 0} images
                  </span>

                </div>

                {!galleryCampaign?.images?.length ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 py-14 text-center">

                    <FaImages
                      className="mx-auto mb-3 text-slate-300"
                      size={35}
                    />

                    <p className="text-sm font-semibold text-slate-500">
                      No gallery images yet.
                    </p>

                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">

                    {galleryCampaign.images
                      .slice()
                      .sort(
                        (a, b) =>
                          Number(a.order || 0) -
                          Number(b.order || 0)
                      )
                      .map((image, index) => (
                        <div
                          key={image?._id || index}
                          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white"
                        >

                          <div className="relative aspect-square overflow-hidden bg-slate-100">

                            <img
                              src={image.url}
                              alt={
                                image.originalName ||
                                `Gallery ${index + 1}`
                              }
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                openImageDeleteModal(
                                  galleryCampaign,
                                  image
                                )
                              }
                              className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow-lg transition group-hover:opacity-100 hover:bg-red-700"
                            >
                              <FaTrash size={13} />
                            </button>

                            <span className="absolute bottom-2 left-2 rounded-lg bg-black/60 px-2 py-1 text-xs font-bold text-white">
                              #{image.order ?? index}
                            </span>

                          </div>

                          <div className="p-3">

                            <p className="truncate text-xs font-bold text-slate-700">
                              {image.originalName ||
                                "Gallery Image"}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {image.mimeType || "image"}
                            </p>

                          </div>

                        </div>
                      ))}

                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      )}

      {/* =======================================================
          DELETE CAMPAIGN MODAL
      ======================================================== */}

      {showDeleteModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FaTrash size={20} />
            </div>

            <div className="mt-5 text-center">

              <h2 className="text-xl font-black text-slate-900">
                Delete Campaign?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-bold text-slate-800">
                  "{campaignToDelete?.title}"
                </span>
                ?
              </p>

              <p className="mt-2 text-xs text-red-500">
                This may also remove the campaign's S3
                images depending on your backend controller.
              </p>

            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">

              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deleting}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >

                {deleting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <FaTrash />
                    Delete
                  </>
                )}

              </button>

            </div>

          </div>

        </div>
      )}

      {/* =======================================================
          DELETE GALLERY IMAGE MODAL
      ======================================================== */}

      {showImageDeleteModal && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FaTrash size={20} />
            </div>

            <div className="mt-5 text-center">

              <h2 className="text-xl font-black text-slate-900">
                Delete Gallery Image?
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                This image will be removed from the campaign
                gallery.
              </p>

            </div>

            <div className="mt-6 flex gap-3">

              <button
                type="button"
                onClick={closeImageDeleteModal}
                disabled={deleting}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteGalleryImage}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >

                {deleting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <FaTrash />
                    Delete
                  </>
                )}

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
    </>
  );
}

export default Campaign;