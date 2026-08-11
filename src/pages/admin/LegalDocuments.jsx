import React, { useEffect, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaEye,
  FaDownload,
  FaTimes,
  FaFileAlt,
  FaCheckCircle,
  FaClock,
  FaCloudUploadAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";

const LegalDocuments = () => {
  const { accessToken } = useAuth();

  const getAuthHeaders = () => {
    const token = accessToken || sessionStorage.getItem("accessToken") || localStorage.getItem("token");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  };
  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [selectedDocument, setSelectedDocument] =
    useState(null);

  const [viewDocument, setViewDocument] = useState(null);

  const [form, setForm] = useState({
    tag: "",
    title: "",
    visibility: "public",
    version: "1.0",
    description: "",
    publishedAt: "",
    active: true,
    file: null,
  });

  /* =====================================================
     FETCH DOCUMENTS
  ===================================================== */

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/doc", {
        params: {
          page,
          limit,
          visibility: "public",
        },
        headers: {
          ...getAuthHeaders(),
        },
      });

      const payload = response?.data?.data ?? response?.data ?? {};

      setDocuments(payload?.documents || []);
      setPagination(
        payload?.pagination || {
          page: 1,
          limit,
          total: 0,
          pages: 1,
        }
      );
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to load documents"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [page, accessToken]);

  /* =====================================================
     FORM CHANGE
  ===================================================== */

  const handleChange = (e) => {
    const { name, value, type, checked, files } =
      e.target;

    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: checked,
      }));

      return;
    }

    if (type === "file") {
      setForm((prev) => ({
        ...prev,
        file: files?.[0] || null,
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =====================================================
     RESET FORM
  ===================================================== */

  const resetForm = () => {
    setForm({
      tag: "",
      title: "",
      visibility: "public",
      version: "1.0",
      description: "",
      publishedAt: "",
      active: true,
      file: null,
    });

    setSelectedDocument(null);
    setEditMode(false);
  };

  /* =====================================================
     OPEN CREATE MODAL
  ===================================================== */

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  /* =====================================================
     OPEN EDIT MODAL
  ===================================================== */

  const openEditModal = (document) => {
    setSelectedDocument(document);

    setForm({
      tag: document.tag || "",
      title: document.title || "",
      visibility: document.visibility || "public",
      version: document.version || "1.0",
      description: document.description || "",
      publishedAt: document.publishedAt
        ? document.publishedAt.substring(0, 10)
        : "",
      active:
        document.active !== undefined
          ? document.active
          : true,
      file: null,
    });

    setEditMode(true);
    setShowModal(true);
  };

  /* =====================================================
     CREATE / UPDATE
  ===================================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!editMode && !form.file) {
        setError("Please select a document file.");
        setSaving(false);
        return;
      }

      const formData = new FormData();

      formData.append("tag", form.tag.trim());
      formData.append("title", form.title.trim());
      formData.append(
        "visibility",
        form.visibility
      );
      formData.append(
        "version",
        form.version.trim()
      );
      formData.append(
        "description",
        form.description.trim()
      );

      if (form.publishedAt) {
        formData.append(
          "publishedAt",
          form.publishedAt
        );
      }

      formData.append(
        "active",
        form.active.toString()
      );

      if (form.file) {
        formData.append("file", form.file);
      }

      const url = editMode
        ? `/legal-documents/${selectedDocument._id}`
        : "/legal-documents";

      const response = await axios({
        method: editMode ? "put" : "post",
        url,
        data: formData,
        headers: {
          ...getAuthHeaders(),
        },
      });

      const result = response?.data?.data ?? response?.data ?? {};

      setSuccess(
        editMode
          ? "Legal document updated successfully."
          : "Legal document created successfully."
      );

      setShowModal(false);
      resetForm();

      await fetchDocuments();
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =====================================================
     DELETE
  ===================================================== */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this legal document?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await axios.delete(`/legal-documents/${id}`, {
        headers: {
          ...getAuthHeaders(),
        },
      });

      setSuccess(
        "Legal document deleted successfully."
      );

      await fetchDocuments();
    } catch (err) {
      console.error(err);

      setError(
        err.message || "Failed to delete document."
      );
    }
  };

  /* =====================================================
     VIEW DOCUMENT
  ===================================================== */

  const handleView = async (document) => {
    try {
      setError("");

      if (document.url) {
        setViewDocument({
          ...document,
          previewUrl: document.url,
        });

        return;
      }

      const response = await axios.get(
        `/legal-documents/${document._id}/url`,
        {
          headers: {
            ...getAuthHeaders(),
          },
        }
      );

      const data = response?.data?.data ?? response?.data ?? {};

      setViewDocument({
        ...document,
        previewUrl: data.url,
      });
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to open document."
      );
    }
  };

  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredDocuments = documents.filter(
    (document) => {
      const value = search.toLowerCase();

      return (
        document.title
          ?.toLowerCase()
          .includes(value) ||
        document.tag
          ?.toLowerCase()
          .includes(value) ||
        document.fileName
          ?.toLowerCase()
          .includes(value)
      );
    }
  );

  /* =====================================================
     FILE SIZE
  ===================================================== */

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(
      bytes /
      (1024 * 1024)
    ).toFixed(1)} MB`;
  };

  /* =====================================================
     DATE
  ===================================================== */

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="space-y-6">
      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Administration
          </p>

          <h1 className="mt-1 text-3xl font-black text-[var(--color-dark)]">
            Legal Documents
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage privacy policies, terms,
            disclaimers and other legal documents.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[var(--color-primary)]
            px-5
            py-3
            text-sm
            font-semibold
            text-white
            shadow-lg
            shadow-orange-500/20
            transition
            hover:bg-[var(--color-primary-dark)]
            hover:-translate-y-0.5
          "
        >
          <FaPlus />
          Add Document
        </button>
      </div>

      {/* =================================================
          ALERTS
      ================================================= */}

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{error}</span>

          <button
            onClick={() => setError("")}
            className="text-red-400 hover:text-red-600"
          >
            <FaTimes />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <span>{success}</span>

          <button
            onClick={() => setSuccess("")}
            className="text-green-500 hover:text-green-700"
          >
            <FaTimes />
          </button>
        </div>
      )}

      {/* =================================================
          SEARCH / SUMMARY
      ================================================= */}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Documents
              </p>

              <h3 className="mt-1 text-2xl font-black text-[var(--color-dark)]">
                {pagination.total}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-blue-bg)] text-[var(--color-nav)]">
              <FaFileAlt />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Current Page
              </p>

              <h3 className="mt-1 text-2xl font-black text-[var(--color-dark)]">
                {pagination.page}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[var(--color-primary)]">
              <FaClock />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Active Documents
              </p>

              <h3 className="mt-1 text-2xl font-black text-[var(--color-dark)]">
                {
                  documents.filter(
                    (doc) => doc.active
                  ).length
                }
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[var(--color-accent)]">
              <FaCheckCircle />
            </div>
          </div>
        </div>
      </div>

      {/* =================================================
          TABLE
      ================================================= */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-bold text-[var(--color-dark)]">
              All Documents
            </h2>

            <p className="text-xs text-slate-400">
              Manage uploaded legal documents
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search documents..."
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                py-2.5
                pl-10
                pr-4
                text-sm
                outline-none
                transition
                focus:border-[var(--color-primary)]
                focus:bg-white
                focus:ring-2
                focus:ring-orange-100
              "
            />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[var(--color-primary)]" />
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-blue-bg)] text-2xl text-[var(--color-nav)]">
              <FaFileAlt />
            </div>

            <h3 className="mt-4 font-bold text-[var(--color-dark)]">
              No legal documents found
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Add your first legal document.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Document
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Tag
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Visibility
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Published
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map(
                  (document) => (
                    <tr
                      key={document._id}
                      className="border-b border-slate-100 transition hover:bg-slate-50"
                    >
                      {/* Document */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[var(--color-primary)]">
                            <FaFileAlt />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[var(--color-dark)]">
                              {document.title}
                            </p>

                            <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                              {document.fileName ||
                                "No file name"}
                            </p>

                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {formatFileSize(
                                document.fileSize
                              )}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Tag */}
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-[var(--color-blue-bg)] px-3 py-1 text-xs font-semibold capitalize text-[var(--color-nav)]">
                          {document.tag}
                        </span>
                      </td>

                      {/* Visibility */}
                      <td className="px-5 py-4">
                        <span
                          className={`
                            rounded-full
                            px-3 py-1
                            text-xs
                            font-semibold
                            capitalize

                            ${
                              document.visibility ===
                              "public"
                                ? "bg-green-50 text-[var(--color-accent)]"
                                : "bg-orange-50 text-[var(--color-primary)]"
                            }
                          `}
                        >
                          {document.visibility}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        {document.active ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)]">
                            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                            <span className="h-2 w-2 rounded-full bg-slate-300" />
                            Inactive
                          </span>
                        )}
                      </td>

                      {/* Published */}
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {formatDate(
                          document.publishedAt
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() =>
                              handleView(document)
                            }
                            title="View"
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-[var(--color-blue-bg)]
                              text-[var(--color-nav)]
                              transition
                              hover:bg-[var(--color-nav)]
                              hover:text-white
                            "
                          >
                            <FaEye />
                          </button>

                          <button
                            onClick={() =>
                              openEditModal(
                                document
                              )
                            }
                            title="Edit"
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-orange-50
                              text-[var(--color-primary)]
                              transition
                              hover:bg-[var(--color-primary)]
                              hover:text-white
                            "
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                document._id
                              )
                            }
                            title="Delete"
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-red-50
                              text-[var(--color-deep)]
                              transition
                              hover:bg-[var(--color-deep)]
                              hover:text-white
                            "
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* =================================================
            PAGINATION
        ================================================= */}

        {!loading &&
          pagination.pages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
              <p className="text-sm text-slate-400">
                Page{" "}
                <span className="font-semibold text-slate-600">
                  {pagination.page}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-600">
                  {pagination.pages}
                </span>
              </p>

              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() =>
                    setPage((prev) =>
                      Math.max(prev - 1, 1)
                    )
                  }
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-lg
                    border
                    border-slate-200
                    text-slate-500
                    transition
                    hover:bg-slate-50
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  <FaChevronLeft />
                </button>

                <button
                  disabled={
                    page >= pagination.pages
                  }
                  onClick={() =>
                    setPage((prev) =>
                      Math.min(
                        prev + 1,
                        pagination.pages
                      )
                    )
                  }
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-lg
                    border
                    border-slate-200
                    text-slate-500
                    transition
                    hover:bg-slate-50
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>
          )}
      </div>

      {/* =================================================
          CREATE / UPDATE MODAL
      ================================================= */}

      {showModal && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-[var(--color-nav-dark)]/70
            p-4
            backdrop-blur-sm
          "
        >
          <div
            className="
              max-h-[90vh]
              w-full
              max-w-2xl
              overflow-y-auto
              rounded-2xl
              bg-white
              shadow-2xl
            "
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-[var(--color-dark)]">
                  {editMode
                    ? "Update Legal Document"
                    : "Add Legal Document"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  {editMode
                    ? "Update document details or replace the file."
                    : "Upload and publish a legal document."}
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-slate-200"
              >
                <FaTimes />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >
              {/* Tag + Title */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Tag
                    <span className="text-red-500">
                      {" "}
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="tag"
                    value={form.tag}
                    onChange={handleChange}
                    placeholder="privacy-policy"
                    required
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      px-4 py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-[var(--color-primary)]
                      focus:bg-white
                      focus:ring-2
                      focus:ring-orange-100
                    "
                  />

                  <p className="mt-1 text-[11px] text-slate-400">
                    Example: privacy-policy,
                    terms-conditions
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Title
                    <span className="text-red-500">
                      {" "}
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Privacy Policy"
                    required
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      px-4 py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-[var(--color-primary)]
                      focus:bg-white
                      focus:ring-2
                      focus:ring-orange-100
                    "
                  />
                </div>
              </div>

              {/* Version + Visibility + Date */}
              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Version
                  </label>

                  <input
                    type="text"
                    name="version"
                    value={form.version}
                    onChange={handleChange}
                    placeholder="1.0"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      px-4 py-3
                      text-sm
                      outline-none
                      focus:border-[var(--color-primary)]
                      focus:ring-2
                      focus:ring-orange-100
                    "
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Visibility
                  </label>

                  <select
                    name="visibility"
                    value={form.visibility}
                    onChange={handleChange}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      px-4 py-3
                      text-sm
                      outline-none
                      focus:border-[var(--color-primary)]
                      focus:ring-2
                      focus:ring-orange-100
                    "
                  >
                    <option value="public">
                      Public
                    </option>

                    <option value="private">
                      Private
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Published At
                  </label>

                  <input
                    type="date"
                    name="publishedAt"
                    value={form.publishedAt}
                    onChange={handleChange}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      px-4 py-3
                      text-sm
                      outline-none
                      focus:border-[var(--color-primary)]
                      focus:ring-2
                      focus:ring-orange-100
                    "
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Enter document description..."
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    px-4 py-3
                    text-sm
                    outline-none
                    transition
                    focus:border-[var(--color-primary)]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-orange-100
                  "
                />
              </div>

              {/* File */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Document File
                  {!editMode && (
                    <span className="text-red-500">
                      {" "}
                      *
                    </span>
                  )}
                </label>

                <label
                  className="
                    flex
                    cursor-pointer
                    flex-col
                    items-center
                    justify-center
                    rounded-2xl
                    border-2
                    border-dashed
                    border-slate-200
                    bg-slate-50
                    px-6
                    py-8
                    text-center
                    transition
                    hover:border-[var(--color-primary)]
                    hover:bg-orange-50/30
                  "
                >
                  <FaCloudUploadAlt className="text-3xl text-[var(--color-primary)]" />

                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    {form.file
                      ? form.file.name
                      : editMode
                      ? "Choose a new file to replace the current one"
                      : "Click to upload document"}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    PDF, DOC, DOCX or other supported
                    document
                  </p>

                  <input
                    type="file"
                    name="file"
                    onChange={handleChange}
                    className="hidden"
                  />
                </label>

                {editMode &&
                  selectedDocument?.fileName && (
                    <p className="mt-2 text-xs text-slate-400">
                      Current file:{" "}
                      <span className="font-medium text-slate-600">
                        {selectedDocument.fileName}
                      </span>
                    </p>
                  )}
              </div>

              {/* Active */}
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <input
                  type="checkbox"
                  name="active"
                  checked={form.active}
                  onChange={handleChange}
                  className="
                    h-4
                    w-4
                    rounded
                    border-slate-300
                    text-[var(--color-primary)]
                    focus:ring-[var(--color-primary)]
                  "
                />

                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Active Document
                  </p>

                  <p className="text-xs text-slate-400">
                    Make this document active and
                    available.
                  </p>
                </div>
              </label>

              {/* Buttons */}
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="
                    rounded-xl
                    border
                    border-slate-200
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-50
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="
                    inline-flex
                    min-w-32
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[var(--color-primary)]
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-orange-500/20
                    transition
                    hover:bg-[var(--color-primary-dark)]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving...
                    </>
                  ) : editMode ? (
                    <>
                      <FaEdit />
                      Update Document
                    </>
                  ) : (
                    <>
                      <FaPlus />
                      Create Document
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================
          VIEW MODAL
      ================================================= */}

      {viewDocument && (
        <div
          className="
            fixed
            inset-0
            z-[110]
            flex
            items-center
            justify-center
            bg-[var(--color-nav-dark)]/80
            p-4
            backdrop-blur-sm
          "
        >
          <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate font-bold text-[var(--color-dark)]">
                  {viewDocument.title}
                </h2>

                <p className="text-xs text-slate-400">
                  {viewDocument.fileName}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {viewDocument.previewUrl && (
                  <a
                    href={viewDocument.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      h-9
                      items-center
                      gap-2
                      rounded-lg
                      bg-[var(--color-primary)]
                      px-4
                      text-xs
                      font-semibold
                      text-white
                      transition
                      hover:bg-[var(--color-primary-dark)]
                    "
                  >
                    <FaDownload />
                    Open
                  </a>
                )}

                <button
                  onClick={() =>
                    setViewDocument(null)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="min-h-0 flex-1 bg-slate-100">
              {viewDocument.previewUrl ? (
                <iframe
                  src={viewDocument.previewUrl}
                  title={viewDocument.title}
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-slate-400">
                    Document preview unavailable.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegalDocuments;