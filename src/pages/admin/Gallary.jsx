import React, { useEffect, useMemo, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaImage,
  FaSearch,
  FaCheckCircle,
  FaFileAlt,
  FaEye,
  FaEyeSlash,
  FaCloudUploadAlt,
  FaExclamationTriangle,
  FaImages,
} from "react-icons/fa";

function Gallary() {
  const auth = useAuth();

  const accessToken =
    auth?.accessToken ||
    auth?.token ||
    sessionStorage.getItem("accessToken") ||
    localStorage.getItem("token");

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

  const [gallery, setGallery] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [editingGallery, setEditingGallery] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [galleryToDelete, setGalleryToDelete] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "draft",
    order: 0,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  // =========================================================
  // GET GALLERY
  // =========================================================

  const fetchGallery = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/gallery");

      const data = response?.data;

      const list =
        data?.data ||
        data?.gallery ||
        data?.results ||
        (Array.isArray(data) ? data : []);

      setGallery(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Fetch gallery error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load gallery."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // =========================================================
  // FORM
  // =========================================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // OPEN CREATE
  // =========================================================

  const openCreateModal = () => {
    setEditingGallery(null);

    setFormData({
      title: "",
      description: "",
      status: "draft",
      order: 0,
    });

    setSelectedImage(null);
    setImagePreview("");

    setError("");
    setSuccess("");

    setShowModal(true);
  };

  // =========================================================
  // OPEN EDIT
  // =========================================================

  const openEditModal = (item) => {
    setEditingGallery(item);

    setFormData({
      title: item?.title || "",
      description: item?.description || "",
      status: item?.status || "draft",
      order: item?.order ?? 0,
    });

    setSelectedImage(null);
    setImagePreview(item?.imageUrl || "");

    setError("");
    setSuccess("");

    setShowModal(true);
  };

  // =========================================================
  // CLOSE MODAL
  // =========================================================

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingGallery(null);

    setFormData({
      title: "",
      description: "",
      status: "draft",
      order: 0,
    });

    setSelectedImage(null);
    setImagePreview("");
  };

  // =========================================================
  // IMAGE SELECT
  // =========================================================

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate image
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // 10 MB limit
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setError("");

    setSelectedImage(file);

    const previewUrl = URL.createObjectURL(file);

    setImagePreview(previewUrl);
  };

  // =========================================================
  // CREATE / UPDATE
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.title.trim()) {
      setError("Please enter gallery title.");
      return;
    }

    /*
     * For CREATE image is required.
     *
     * For UPDATE image is optional because existing image
     * can remain unchanged.
     */
    if (!editingGallery && !selectedImage) {
      setError("Please select an image.");
      return;
    }

    try {
      setSaving(true);

      const data = new FormData();

      data.append("title", formData.title.trim());
      data.append("description", formData.description.trim());
      data.append("status", formData.status);
      data.append("order", Number(formData.order) || 0);

      if (selectedImage) {
        data.append("image", selectedImage);
      }

      if (editingGallery?._id) {
        /*
         * PUT /gallery/:id
         */

        const response = await axios.put(
          `/gallery/${editingGallery._id}`,
          data,
          {
            headers: {
              ...getAuthHeaders(),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        console.log("Gallery updated:", response?.data);

        setSuccess("Gallery image updated successfully.");
      } else {
        /*
         * POST /gallery
         */

        const response = await axios.post("/gallery", data, {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        });

        console.log("Gallery created:", response?.data);

        setSuccess("Gallery image created successfully.");
      }

      await fetchGallery();

      setTimeout(() => {
        closeModal();
        setSuccess("");
      }, 700);
    } catch (err) {
      console.error("Save gallery error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to save gallery image."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // DELETE
  // =========================================================

  const openDeleteModal = (item) => {
    setGalleryToDelete(item);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowDeleteModal(false);
    setGalleryToDelete(null);
  };

  const handleDelete = async () => {
    if (!galleryToDelete?._id) return;

    try {
      setDeleting(true);
      setError("");

      await axios.delete(`/gallery/${galleryToDelete._id}`, {
        headers: getAuthHeaders(),
      });

      setSuccess("Gallery image deleted successfully.");

      await fetchGallery();

      setTimeout(() => {
        setSuccess("");
      }, 2500);

      closeDeleteModal();
    } catch (err) {
      console.error("Delete gallery error:", err);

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

  const filteredGallery = useMemo(() => {
    return [...gallery]
      .filter((item) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
          !search ||
          item?.title?.toLowerCase().includes(searchText) ||
          item?.description?.toLowerCase().includes(searchText) ||
          item?.originalName?.toLowerCase().includes(searchText);

        const matchesStatus =
          statusFilter === "all" ||
          item?.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        return Number(a?.order || 0) - Number(b?.order || 0);
      });
  }, [gallery, search, statusFilter]);

  // =========================================================
  // STATS
  // =========================================================

  const totalImages = gallery.length;

  const activeImages = gallery.filter(
    (item) => item?.status === "active"
  ).length;

  const draftImages = gallery.filter(
    (item) => item?.status === "draft"
  ).length;

  // =========================================================
  // FORMAT SIZE
  // =========================================================

  const formatFileSize = (bytes) => {
    if (!bytes || bytes <= 0) {
      return "0 KB";
    }

    const units = ["Bytes", "KB", "MB", "GB"];

    const index = Math.floor(
      Math.log(bytes) / Math.log(1024)
    );

    return `${(bytes / Math.pow(1024, index)).toFixed(1)} ${
      units[index]
    }`;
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
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <FaImages size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                  Gallery
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage images displayed in your website gallery.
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
            Add Image
          </button>
        </div>

        {/* =====================================================
            ALERT
        ====================================================== */}

        {error && !showModal && (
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

        {success && !showModal && (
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

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Images
                </p>

                <h2 className="mt-2 text-3xl font-black text-slate-900">
                  {totalImages}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FaImages />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Active Images
                </p>

                <h2 className="mt-2 text-3xl font-black text-green-600">
                  {activeImages}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <FaCheckCircle />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Draft Images
                </p>

                <h2 className="mt-2 text-3xl font-black text-amber-600">
                  {draftImages}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <FaFileAlt />
              </div>
            </div>
          </div>

        </div>

        {/* =====================================================
            FILTER BAR
        ====================================================== */}

        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="relative w-full lg:max-w-md">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search gallery..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                  statusFilter === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter("active")}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                  statusFilter === "active"
                    ? "bg-green-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Active
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter("draft")}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                  statusFilter === "draft"
                    ? "bg-amber-500 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Draft
              </button>
            </div>

          </div>
        </div>

        {/* =====================================================
            LOADING
        ====================================================== */}

        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="aspect-square animate-pulse bg-slate-200" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =====================================================
            EMPTY
        ====================================================== */}

        {!loading && filteredGallery.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <FaImages size={25} />
            </div>

            <h3 className="text-xl font-black text-slate-900">
              No gallery images found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {search
                ? "No gallery images match your search."
                : "You haven't added any gallery images yet."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                <FaPlus />
                Add Your First Image
              </button>
            )}

          </div>
        )}

        {/* =====================================================
            GALLERY GRID
        ====================================================== */}

        {!loading && filteredGallery.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredGallery.map((item) => (
              <div
                key={item?._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* IMAGE */}
                <div className="relative aspect-square overflow-hidden bg-slate-100">

                  {item?.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item?.title || "Gallery image"}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <FaImage size={50} />
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />

                  {/* Status */}
                  <div className="absolute right-3 top-3">
                    {item?.status === "active" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                        <FaCheckCircle />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                        <FaFileAlt />
                        Draft
                      </span>
                    )}
                  </div>

                  {/* Order */}
                  <div className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur">
                    Order: {item?.order ?? 0}
                  </div>

                </div>

                {/* CONTENT */}
                <div className="p-5">

                  <h3 className="line-clamp-2 text-lg font-black text-slate-900">
                    {item?.title}
                  </h3>

                  {item?.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  )}

                  {/* File info */}
                  <div className="mt-4 space-y-1.5 text-xs text-slate-400">

                    {item?.originalName && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate">
                          {item.originalName}
                        </span>

                        <span className="shrink-0">
                          {formatFileSize(item?.size)}
                        </span>
                      </div>
                    )}

                    {item?.mimeType && (
                      <div>
                        {item.mimeType}
                      </div>
                    )}

                  </div>

                  {/* ACTIONS */}
                  <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">

                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => openDeleteModal(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* =======================================================
          CREATE / EDIT MODAL
      ======================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">

              <div>
                <h2 className="text-xl font-black text-slate-900">
                  {editingGallery
                    ? "Edit Gallery Image"
                    : "Add Gallery Image"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingGallery
                    ? "Update gallery information or replace the image."
                    : "Upload an image to your gallery."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 disabled:opacity-50"
              >
                <FaTimes />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              {/* Modal Error */}

              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                  <FaExclamationTriangle className="mt-0.5 shrink-0" />

                  <span>{error}</span>

                </div>
              )}

              {/* IMAGE UPLOAD */}

              <div className="mb-6">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Gallery Image
                  {!editingGallery && (
                    <span className="text-red-500"> *</span>
                  )}
                </label>

                <label className="group relative block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-orange-400 hover:bg-orange-50">

                  {imagePreview ? (
                    <div className="relative aspect-video">

                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">

                        <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-800">
                          <FaCloudUploadAlt />
                          Change Image
                        </div>

                      </div>

                    </div>
                  ) : (
                    <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">

                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                        <FaCloudUploadAlt size={25} />
                      </div>

                      <p className="text-sm font-bold text-slate-700">
                        Click to upload image
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        JPG, JPEG, PNG, WEBP up to 10 MB
                      </p>

                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>

                {selectedImage && (
                  <div className="mt-2 text-xs text-slate-500">
                    Selected:{" "}
                    <span className="font-semibold">
                      {selectedImage.name}
                    </span>
                  </div>
                )}

                {editingGallery && !selectedImage && (
                  <p className="mt-2 text-xs text-slate-400">
                    Leave the image unchanged to keep the existing S3 image.
                  </p>
                )}

              </div>

              {/* TITLE */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Title
                  <span className="text-red-500"> *</span>
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  maxLength={200}
                  placeholder="Enter image title"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.title.length}/200
                </div>

              </div>

              {/* DESCRIPTION */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Description
                  <span className="ml-1 text-xs font-normal text-slate-400">
                    Optional
                  </span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  maxLength={2000}
                  rows={4}
                  placeholder="Enter image description"
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.description.length}/2000
                </div>

              </div>

              {/* ORDER */}

              <div className="mb-5">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Display Order
                </label>

                <input
                  type="number"
                  name="order"
                  value={formData.order}
                  onChange={handleInputChange}
                  min="0"
                  step="1"
                  placeholder="0"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <p className="mt-1 text-xs text-slate-400">
                  Lower numbers appear first.
                </p>

              </div>

              {/* STATUS */}

              <div className="mb-6">

                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Status
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {/* ACTIVE */}

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        status: "active",
                      }))
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.status === "active"
                        ? "border-green-500 bg-green-50 ring-2 ring-green-100"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >

                    <div className="flex items-center gap-2">

                      <FaEye
                        className={
                          formData.status === "active"
                            ? "text-green-600"
                            : "text-slate-400"
                        }
                      />

                      <span className="font-bold text-slate-900">
                        Active
                      </span>

                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      Show in gallery
                    </p>

                  </button>

                  {/* DRAFT */}

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        status: "draft",
                      }))
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.status === "draft"
                        ? "border-amber-500 bg-amber-50 ring-2 ring-amber-100"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >

                    <div className="flex items-center gap-2">

                      <FaEyeSlash
                        className={
                          formData.status === "draft"
                            ? "text-amber-600"
                            : "text-slate-400"
                        }
                      />

                      <span className="font-bold text-slate-900">
                        Draft
                      </span>

                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      Keep hidden
                    </p>

                  </button>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      {editingGallery ? <FaEdit /> : <FaPlus />}

                      {editingGallery
                        ? "Update Image"
                        : "Upload Image"}
                    </>
                  )}

                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* =======================================================
          DELETE MODAL
      ======================================================== */}

      {showDeleteModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

          <div className="modal-scrollbar-hidden w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FaTrash size={20} />
            </div>

            <div className="mt-5 text-center">

              <h2 className="text-xl font-black text-slate-900">
                Delete Gallery Image?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-bold text-slate-800">
                  "{galleryToDelete?.title}"
                </span>
                ?
              </p>

              <p className="mt-2 text-xs text-red-500">
                The image will also be removed from S3 if your
                backend delete controller handles S3 cleanup.
              </p>

            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">

              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deleting}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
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

export default Gallary;