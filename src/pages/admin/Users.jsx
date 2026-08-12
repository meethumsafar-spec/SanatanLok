import React, { useEffect, useMemo, useState } from "react";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";
import {
  FaSearch,
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaEye,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaUsers,
  FaSyncAlt,
} from "react-icons/fa";


function Users() {
  const { accessToken } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [selectedUser, setSelectedUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  const USERS_PER_PAGE = 10;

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
  // GET ALL USERS
  // =========================================================
  const getUsers = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await axios.get(
        `/admin/users`,
        {
          headers: getAuthHeaders(),
        }
      );

      /*
        Expected response:

        {
          success: true,
          message: "Users fetched successfully.",
          data: {
            users: [...]
          }
        }

        If your sendRes returns data directly in another property,
        adjust response.data.data.users accordingly.
      */

      const fetchedUsers =
        response?.data?.data?.users ||
        response?.data?.users ||
        [];

      setUsers(fetchedUsers);
    } catch (err) {
      console.error("Get Users Error:", err);

      setError(
        err?.response?.data?.message ||
          "Unable to fetch users. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================
  useEffect(() => {
    getUsers();
  }, [accessToken]);

  // =========================================================
  // SEARCH
  // =========================================================
  const filteredUsers = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      return users;
    }

    return users.filter((user) => {
      const fullName = `${user.firstName || ""} ${
        user.lastName || ""
      }`.toLowerCase();

      return (
        fullName.includes(value) ||
        (user.email || "").toLowerCase().includes(value) ||
        (user.role || "").toLowerCase().includes(value)
      );
    });
  }, [users, search]);

  // =========================================================
  // PAGINATION
  // =========================================================
  const totalPages = Math.ceil(
    filteredUsers.length / USERS_PER_PAGE
  );

  const paginatedUsers = useMemo(() => {
    const startIndex = (page - 1) * USERS_PER_PAGE;

    return filteredUsers.slice(
      startIndex,
      startIndex + USERS_PER_PAGE
    );
  }, [filteredUsers, page]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    if (page > totalPages && totalPages > 0) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  // =========================================================
  // GET USER PROFILE
  // =========================================================
  const viewProfile = async (userId) => {
    try {
      setProfileLoading(true);
      setProfileError("");
      setSelectedUser(null);

      const response = await axios.get(
        `/admin/users/${userId}`,
        {
          headers: getAuthHeaders(),
        }
      );

      const user =
        response?.data?.data?.user ||
        response?.data?.user;

      if (!user) {
        throw new Error("User profile not found.");
      }

      setSelectedUser(user);
    } catch (err) {
      console.error("Get User Profile Error:", err);

      setProfileError(
        err?.response?.data?.message ||
          "Unable to fetch user profile."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  // =========================================================
  // CLOSE PROFILE MODAL
  // =========================================================
  const closeProfile = () => {
    setSelectedUser(null);
    setProfileError("");
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================================================
  // GET INITIALS
  // =========================================================
  const getInitials = (user) => {
    const first = user?.firstName?.charAt(0) || "";
    const last = user?.lastName?.charAt(0) || "";

    return `${first}${last}`.toUpperCase() || "U";
  };

  // =========================================================
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-[var(--color-primary)] rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-gray-500 text-sm">
            Loading users...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center shadow-sm">
              <FaUsers />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Users
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage and view registered users
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => getUsers(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition disabled:opacity-60"
        >
          <FaSyncAlt
            className={refreshing ? "animate-spin" : ""}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* =====================================================
          ERROR
      ====================================================== */}
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* =====================================================
          STATS
      ====================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Users
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {users.length}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-lg bg-orange-50 text-[var(--color-primary)] flex items-center justify-center">
              <FaUsers />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Search Results
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {filteredUsers.length}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FaSearch />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Current Page
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {totalPages > 0 ? page : 0}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
              <FaUser />
            </div>
          </div>
        </div>

      </div>

      {/* =====================================================
          SEARCH
      ====================================================== */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">

        <div className="relative max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or role..."
            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition"
          />
        </div>

      </div>

      {/* =====================================================
          USERS TABLE
      ====================================================== */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[800px]">

            <thead className="bg-gray-50 border-b border-gray-200">

              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  User
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Email
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Role
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Joined
                </th>

                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (

                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition"
                  >

                    {/* USER */}
                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={`${user.firstName} ${user.lastName}`}
                            className="w-11 h-11 rounded-full object-cover border border-gray-200"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-orange-100 text-[var(--color-primary)] flex items-center justify-center font-semibold">
                            {getInitials(user)}
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-900">
                            {user.firstName} {user.lastName}
                          </p>

                          <p className="text-xs text-gray-500 mt-0.5">
                            ID: {String(user.id).slice(-8)}
                          </p>
                        </div>

                      </div>

                    </td>

                    {/* EMAIL */}
                    <td className="px-6 py-4">

                      <div className="flex items-center gap-2 text-gray-600">
                        <FaEnvelope className="text-gray-400 text-sm" />

                        <span className="text-sm">
                          {user.email}
                        </span>
                      </div>

                    </td>

                    {/* ROLE */}
                    <td className="px-6 py-4">

                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold capitalize">
                        {user.role || "user"}
                      </span>

                    </td>

                    {/* CREATED */}
                    <td className="px-6 py-4">

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCalendarAlt className="text-gray-400" />

                        {formatDate(user.createdAt)}
                      </div>

                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4 text-right">

                      <button
                        type="button"
                        onClick={() => viewProfile(user.id)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition shadow-sm"
                      >
                        <FaEye />
                        View Profile
                      </button>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-16 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xl">
                        <FaUsers />
                      </div>

                      <h3 className="mt-4 font-semibold text-gray-800">
                        No users found
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {search
                          ? "Try changing your search."
                          : "There are no registered users yet."}
                      </p>

                    </div>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ===================================================
            PAGINATION
        ==================================================== */}
        {totalPages > 0 && (
          <div className="border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-800">
                {(page - 1) * USERS_PER_PAGE + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-800">
                {Math.min(
                  page * USERS_PER_PAGE,
                  filteredUsers.length
                )}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-800">
                {filteredUsers.length}
              </span>{" "}
              users
            </p>

            <div className="flex items-center gap-2">

              <button
                type="button"
                disabled={page === 1}
                onClick={() =>
                  setPage((prev) => Math.max(prev - 1, 1))
                }
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <FaChevronLeft />
              </button>

              <div className="px-4 py-2 rounded-lg bg-gray-100 text-sm font-semibold text-gray-700">
                {page} / {totalPages}
              </div>

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() =>
                  setPage((prev) =>
                    Math.min(prev + 1, totalPages)
                  )
                }
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <FaChevronRight />
              </button>

            </div>

          </div>
        )}

      </div>

      {/* =====================================================
          PROFILE MODAL
      ====================================================== */}
      {(profileLoading || selectedUser || profileError) && (

        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeProfile}
        >

          <div
            className="w-full max-w-2xl max-h-[calc(100vh-4rem)] bg-white rounded-[32px] shadow-2xl ring-1 ring-black/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="bg-[var(--color-primary)]/10 px-6 py-5 border-b border-gray-200 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-primary)] font-semibold">
                  User Profile
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-gray-900">
                  Account Details
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Review the selected user information and account activity.
                </p>
              </div>

              <button
                type="button"
                onClick={closeProfile}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close profile"
              >
                <FaTimes />
              </button>
            </div>

            <div className="px-6 pb-6 pt-4 max-h-[calc(100vh-12rem)] overflow-y-auto min-h-0">
              {profileLoading && (
                <div className="py-16 text-center">
                  <div className="w-12 h-12 border-4 border-gray-200 border-t-[var(--color-primary)] rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-gray-500 mt-4">
                    Loading profile...
                  </p>
                </div>
              )}

              {!profileLoading && profileError && (
                <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                    <FaTimes />
                  </div>
                  <p className="mt-4 text-sm text-red-700">
                    {profileError}
                  </p>
                  <button
                    type="button"
                    onClick={closeProfile}
                    className="mt-6 inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    Close
                  </button>
                </div>
              )}

              {!profileLoading && !profileError && selectedUser && (
                <div className="space-y-6">
                  <div className="rounded-[28px] border border-gray-200 bg-gray-50 p-6">
                    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
                      <div className="flex items-center gap-4">
                        {selectedUser.avatar ? (
                          <img
                            src={selectedUser.avatar}
                            alt={`${selectedUser.firstName} ${selectedUser.lastName}`}
                            className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-sm"
                          />
                        ) : (
                          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-3xl font-bold text-[var(--color-primary)] border-4 border-white shadow-sm">
                            {getInitials(selectedUser)}
                          </div>
                        )}

                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
                            {selectedUser.role || "user"}
                          </p>
                          <h3 className="mt-2 text-3xl font-semibold text-gray-900">
                            {selectedUser.firstName} {selectedUser.lastName}
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 break-all">
                            {selectedUser.email}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        Full Name
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900">
                        {selectedUser.firstName} {selectedUser.lastName}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        Email
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900 break-all">
                        {selectedUser.email}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        Role
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900 capitalize">
                        {selectedUser.role || "user"}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        User ID
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900">
                        {String(selectedUser.id).slice(-12)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        Account Created
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900">
                        {formatDate(selectedUser.createdAt)}
                      </p>
                    </div>
                    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                        Last Updated
                      </p>
                      <p className="mt-3 text-sm font-semibold text-gray-900">
                        {formatDate(selectedUser.updatedAt)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeProfile}
                    className="w-full rounded-3xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
