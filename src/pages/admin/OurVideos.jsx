import React, { useEffect, useMemo, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaYoutube,
  FaPlay,
  FaSearch,
  FaEye,
  FaEyeSlash,
  FaVideo,
  FaCheckCircle,
  FaFileAlt,
  FaExclamationTriangle,
} from "react-icons/fa";

const OurVideos = () => {
  const auth = useAuth();

  /*
   * Depending on your AuthContext implementation,
   * accessToken may already be available here.
   */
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

  const [videos, setVideos] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [videoToDelete, setVideoToDelete] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    youtubeUrl: "",
    status: "draft",
  });

  /*
   * =========================================================
   * API
   * =========================================================
   */

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/our-videos");

      const data = response?.data;

      /*
       * Supports common backend response formats:
       *
       * {
       *   data: [...]
       * }
       *
       * or
       *
       * {
       *   videos: [...]
       * }
       *
       * or directly [...]
       */
      const list =
        data?.data ||
        data?.videos ||
        data?.results ||
        (Array.isArray(data) ? data : []);

      setVideos(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Fetch videos error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load videos."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  /*
   * =========================================================
   * FORM
   * =========================================================
   */

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openCreateModal = () => {
    setEditingVideo(null);

    setFormData({
      title: "",
      description: "",
      youtubeUrl: "",
      status: "draft",
    });

    setError("");
    setSuccess("");
    setShowModal(true);
  };

  const openEditModal = (video) => {
    setEditingVideo(video);

    setFormData({
      title: video?.title || "",
      description: video?.description || "",
      youtubeUrl: video?.youtubeUrl || "",
      status: video?.status || "draft",
    });

    setError("");
    setSuccess("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingVideo(null);

    setFormData({
      title: "",
      description: "",
      youtubeUrl: "",
      status: "draft",
    });
  };

  /*
   * =========================================================
   * CREATE / UPDATE
   * =========================================================
   */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.title.trim()) {
      setError("Please enter video title.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please enter video description.");
      return;
    }

    if (!formData.youtubeUrl.trim()) {
      setError("Please enter YouTube URL.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        youtubeUrl: formData.youtubeUrl.trim(),
        status: formData.status,
      };

      if (editingVideo?._id) {
        /*
         * PUT /our-videos/:id
         */
        const response = await axios.put(
          `/our-videos/${editingVideo._id}`,
          payload,
          {
            headers: getAuthHeaders(),
          }
        );

        console.log("Video updated:", response?.data);

        setSuccess("Video updated successfully.");
      } else {
        /*
         * POST /our-videos
         */
        const response = await axios.post("/our-videos", payload, {
          headers: getAuthHeaders(),
        });

        console.log("Video created:", response?.data);

        setSuccess("Video created successfully.");
      }

      await fetchVideos();

      setTimeout(() => {
        closeModal();
        setSuccess("");
      }, 700);
    } catch (err) {
      console.error("Save video error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to save video."
      );
    } finally {
      setSaving(false);
    }
  };

  /*
   * =========================================================
   * DELETE
   * =========================================================
   */

  const openDeleteModal = (video) => {
    setVideoToDelete(video);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowDeleteModal(false);
    setVideoToDelete(null);
  };

  const handleDelete = async () => {
    if (!videoToDelete?._id) return;

    try {
      setDeleting(true);
      setError("");

      await axios.delete(`/our-videos/${videoToDelete._id}`, {
        headers: getAuthHeaders(),
      });

      setSuccess("Video deleted successfully.");

      await fetchVideos();

      setTimeout(() => {
        setSuccess("");
      }, 2500);

      closeDeleteModal();
    } catch (err) {
      console.error("Delete video error:", err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to delete video."
      );
    } finally {
      setDeleting(false);
    }
  };

  /*
   * =========================================================
   * FILTER
   * =========================================================
   */

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        !search ||
        video?.title?.toLowerCase().includes(searchText) ||
        video?.description?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" || video?.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [videos, search, statusFilter]);

  /*
   * =========================================================
   * YOUTUBE HELPERS
   * =========================================================
   */

  const getYoutubeId = (url) => {
    if (!url) return null;

    try {
      const parsedUrl = new URL(url);

      /*
       * https://www.youtube.com/watch?v=VIDEO_ID
       */
      if (parsedUrl.hostname.includes("youtube.com")) {
        const id = parsedUrl.searchParams.get("v");

        if (id) {
          return id;
        }

        /*
         * https://www.youtube.com/embed/VIDEO_ID
         */
        if (parsedUrl.pathname.startsWith("/embed/")) {
          return parsedUrl.pathname.split("/embed/")[1];
        }

        /*
         * https://www.youtube.com/shorts/VIDEO_ID
         */
        if (parsedUrl.pathname.startsWith("/shorts/")) {
          return parsedUrl.pathname.split("/shorts/")[1];
        }
      }

      /*
       * https://youtu.be/VIDEO_ID
       */
      if (parsedUrl.hostname === "youtu.be") {
        return parsedUrl.pathname.substring(1);
      }

      return null;
    } catch {
      return null;
    }
  };

  const getYoutubeThumbnail = (url) => {
    const id = getYoutubeId(url);

    if (!id) {
      return null;
    }

    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  };

  /*
   * =========================================================
   * STATS
   * =========================================================
   */

  const totalVideos = videos.length;

  const activeVideos = videos.filter(
    (video) => video?.status === "active"
  ).length;

  const draftVideos = videos.filter(
    (video) => video?.status === "draft"
  ).length;

  /*
   * =========================================================
   * UI
   * =========================================================
   */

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
                <FaVideo size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                  Our Videos
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage YouTube videos displayed on your website.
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
            Add Video
          </button>
        </div>

        {/* =====================================================
            ALERTS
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
            STAT CARDS
        ====================================================== */}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Videos
                </p>

                <h2 className="mt-2 text-3xl font-black text-slate-900">
                  {totalVideos}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FaVideo />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Active Videos
                </p>

                <h2 className="mt-2 text-3xl font-black text-green-600">
                  {activeVideos}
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
                  Draft Videos
                </p>

                <h2 className="mt-2 text-3xl font-black text-amber-600">
                  {draftVideos}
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
                placeholder="Search videos..."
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="h-52 animate-pulse bg-slate-200" />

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

        {!loading && filteredVideos.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <FaVideo size={25} />
            </div>

            <h3 className="text-xl font-black text-slate-900">
              No videos found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {search
                ? "No videos match your search."
                : "You haven't added any videos yet."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                <FaPlus />
                Add Your First Video
              </button>
            )}
          </div>
        )}

        {/* =====================================================
            VIDEO GRID
        ====================================================== */}

        {!loading && filteredVideos.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredVideos.map((video) => {
              const thumbnail = getYoutubeThumbnail(video?.youtubeUrl);

              return (
                <div
                  key={video?._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={video?.title || "YouTube video"}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-slate-800 text-white">
                        <FaYoutube size={50} />
                      </div>
                    )}

                    {/* Play */}
                    <a
                      href={video?.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition hover:scale-110"
                    >
                      <FaPlay className="ml-1" />
                    </a>

                    {/* Status */}
                    <div className="absolute right-3 top-3">
                      {video?.status === "active" ? (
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
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="line-clamp-2 text-lg font-black text-slate-900">
                      {video?.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                      {video?.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                      <FaYoutube className="text-red-500" />

                      <span className="truncate">
                        {video?.youtubeUrl}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => openEditModal(video)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
                      >
                        <FaEdit />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => openDeleteModal(video)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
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
          <div className="modal-scrollbar-hidden max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  {editingVideo ? "Edit Video" : "Add New Video"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingVideo
                    ? "Update your video information."
                    : "Add a YouTube video to your website."}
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

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6">

              {/* Error */}
              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <FaExclamationTriangle className="mt-0.5 shrink-0" />

                  <span>{error}</span>
                </div>
              )}

              {/* Title */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Video Title
                  <span className="text-red-500"> *</span>
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  maxLength={200}
                  placeholder="Enter video title"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.title.length}/200
                </div>
              </div>

              {/* Description */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Description
                  <span className="text-red-500"> *</span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  maxLength={2000}
                  rows={5}
                  placeholder="Enter video description"
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                <div className="mt-1 text-right text-xs text-slate-400">
                  {formData.description.length}/2000
                </div>
              </div>

              {/* YouTube URL */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  YouTube URL
                  <span className="text-red-500"> *</span>
                </label>

                <div className="relative">
                  <FaYoutube className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500" />

                  <input
                    type="url"
                    name="youtubeUrl"
                    value={formData.youtubeUrl}
                    onChange={handleInputChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Supported formats: youtube.com/watch, youtu.be,
                  youtube.com/embed and YouTube Shorts.
                </p>
              </div>

              {/* Status */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Status
                </label>

                <div className="grid grid-cols-2 gap-3">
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
                      Show on website
                    </p>
                  </button>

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

              {/* Preview */}
              {formData.youtubeUrl &&
                getYoutubeThumbnail(formData.youtubeUrl) && (
                  <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200">
                    <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
                      <p className="text-sm font-bold text-slate-700">
                        YouTube Preview
                      </p>
                    </div>

                    <img
                      src={getYoutubeThumbnail(formData.youtubeUrl)}
                      alt="YouTube preview"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                )}

              {/* Buttons */}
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
                      {editingVideo ? <FaEdit /> : <FaPlus />}
                      {editingVideo ? "Update Video" : "Create Video"}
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
                Delete Video?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-bold text-slate-800">
                  "{videoToDelete?.title}"
                </span>
                ? This action cannot be undone.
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
};

export default OurVideos;