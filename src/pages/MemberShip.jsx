import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaIdCard,
  FaEnvelope,
  FaUser,
  FaArrowLeft,
  FaShieldAlt,
  FaCopy,
  FaCheck,
  FaQrcode,
  FaCalendarAlt
} from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "../utils/axios";

function MemberShip() {
  const { id } = useParams();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  // ============================================================
  // VERIFY MEMBERSHIP
  // ============================================================

  const verifyMembership = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!id) {
        setError("Membership ID is missing.");
        return;
      }

      const response = await axios.get(`/doc/membership-card/${id}`);

      if (response?.data?.success && response?.data?.data) {
        setMember(response.data.data);
      } else {
        setError(
          response?.data?.message || "Membership verification failed."
        );
      }
    } catch (err) {
      console.error("Membership verification error:", err);
      setError(
        err?.response?.data?.message || "Unable to verify membership."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    verifyMembership();
  }, [verifyMembership]);

  const copyIdToClipboard = () => {
    if (member?.memberId) {
      navigator.clipboard.writeText(member.memberId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // ============================================================
  // LOADING STATE (Modern Skeleton UI)
  // ============================================================

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4 py-12">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="h-4 w-32 bg-slate-200 animate-pulse rounded-full" />
              <div className="h-6 w-20 bg-slate-200 animate-pulse rounded-full" />
            </div>
            <div className="flex flex-col items-center space-y-4 py-4">
              <div className="h-28 w-28 bg-slate-200 animate-pulse rounded-full" />
              <div className="h-6 w-48 bg-slate-200 animate-pulse rounded-md" />
              <div className="h-4 w-36 bg-slate-200 animate-pulse rounded-md" />
            </div>
            <div className="space-y-3 pt-2">
              <div className="h-14 bg-slate-100 animate-pulse rounded-2xl" />
              <div className="h-14 bg-slate-100 animate-pulse rounded-2xl" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ============================================================
  // ERROR STATE
  // ============================================================

  if (error || !member) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4 py-12">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 text-center shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-red-500" />
            
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 mb-4 shadow-inner">
              <FaTimesCircle className="text-3xl" />
            </div>

            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Verification Failed
            </h1>

            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {error || "We could not locate or verify this membership record in our official database."}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-slate-900 text-white font-medium text-sm transition-all hover:bg-slate-800 active:scale-[0.99] shadow-md shadow-slate-900/10"
              >
                <FaArrowLeft className="text-xs" />
                Return to Homepage
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ============================================================
  // VERIFIED REDESIGN STATE
  // ============================================================

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-blue-bg)] font-sans antialiased">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-xl">
          
          {/* Main Digital Membership Card */}
          <section className="relative overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100 transition-all duration-300">
            
            {/* Top Security Banner Header */}
            <div className="relative overflow-hidden bg-[var(--color-nav)] px-6 py-5 text-white">
              {/* Background ambient lighting effects */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-primary)] opacity-20 blur-2xl" />
              <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-emerald-500 opacity-10 blur-2xl" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary-2)]">
                    Sanatanlok Kalyan Foundation
                  </p>
                  <h3 className="text-sm font-semibold tracking-tight text-white/90">
                    Membership Status
                  </h3>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-emerald-400 backdrop-blur-md">
                  <FaShieldAlt className="text-xs" />
                  <span className="text-[10px] font-semibold tracking-wide uppercase">
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content Area */}
            <div className="px-6 pt-8 pb-6 sm:px-8">
              
              {/* Member Profile Avatar & Main Info */}
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 pb-8 border-b border-slate-100">
                <div className="relative shrink-0">
                  <div className="h-28 w-28 overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-xl ring-1 ring-slate-200">
                    {member.profile ? (
                      <img
                        src={member.profile}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-300">
                        <FaUser className="text-4xl" />
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg ring-2 ring-white">
                    <FaCheckCircle className="text-sm" />
                  </div>
                </div>

                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active Foundation Member
                  </div>
                  
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 break-words">
                    {member.name}
                  </h2>
                  
                  <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1">
                    <FaCheck className="text-emerald-500 text-[10px]" />
                    Record Authenticated
                  </p>
                </div>
              </div>

              {/* Identity & Contact Detail Grid */}
              <div className="grid gap-3 pt-6 sm:grid-cols-2">
                
                {/* Member ID Field with Copy */}
                <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all hover:bg-slate-50">
                  <div>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        Membership ID
                      </span>
                      <FaIdCard className="text-xs text-[var(--color-primary)]" />
                    </div>
                    <p className="font-mono text-sm font-bold text-slate-800 break-all">
                      {member.memberId || "N/A"}
                    </p>
                  </div>
                  
                  {member.memberId && (
                    <button
                      onClick={copyIdToClipboard}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-primary)] hover:underline self-start"
                    >
                      {copied ? (
                        <>
                          <FaCheck className="text-emerald-500" /> Copied!
                        </>
                      ) : (
                        <>
                          <FaCopy /> Copy ID
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Email Field */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-all hover:bg-slate-50">
                  <div>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        Registered Email
                      </span>
                      <FaEnvelope className="text-xs text-[var(--color-primary)]" />
                    </div>
                    <p className="text-sm font-semibold text-slate-800 break-all">
                      {member.email || "N/A"}
                    </p>
                  </div>
                  <div className="mt-3 text-[10px] text-slate-400">
                    Primary Contact
                  </div>
                </div>

              </div>

              {/* Status Certificate Section */}
              <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/20">
                    <FaShieldAlt className="text-lg" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      System Status
                    </p>
                    <p className="text-xs font-bold text-emerald-950">
                      Verified & In Good Standing
                    </p>
                  </div>
                </div>
                <FaQrcode className="text-2xl text-emerald-800/20" />
              </div>

            </div>

            {/* Bottom Footer Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/50 px-6 py-3.5 text-center sm:text-left">
              <p className="text-[10px] font-medium text-slate-400">
                Seva • Sanskar • Samaj • Kalyan
              </p>
              <p className="text-[10px] font-semibold text-[var(--color-nav)]">
                sanatanlokkalyanfoundation.org
              </p>
            </div>

          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default MemberShip;