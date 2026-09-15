import React, { useState } from "react";
import {
  FaUniversity,
  FaTimes,
  FaCopy,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";

const BankDonationBadge = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState("");

  // ============================================================
  // BANK DETAILS
  // ============================================================

  const bankDetails = {
    bankName: import.meta.env.VITE_BANK_NAME,
    accountName: import.meta.env.VITE_BANK_ACCOUNT_NAME,
    accountNumber: import.meta.env.VITE_BANK_ACCOUNT_NUMBER,
    ifsc: import.meta.env.VITE_BANK_IFSC,
    branchCode: import.meta.env.VITE_BANK_BRANCH_CODE,
    branch: import.meta.env.VITE_BANK_BRANCH,
    address: import.meta.env.VITE_BANK_ADDRESS,
  };

  // ============================================================
  // COPY
  // ============================================================

  const copyToClipboard = async (value, type) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);

      setCopied(type);

      setTimeout(() => {
        setCopied("");
      }, 1800);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // ============================================================
  // CLOSE
  // ============================================================

  const closePanel = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ========================================================
          VERTICAL BANK BADGE
      ======================================================== */}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open bank donation details"
        className="
          fixed
          right-0
          top-1/2
          z-[9998]
          -translate-y-1/2
          rounded-l-2xl
          bg-[var(--color-primary)]
          text-[var(--color-white)]
          shadow-[-6px_6px_25px_rgba(0,0,0,0.18)]
          transition-all
          duration-300
          hover:bg-[var(--color-primary-dark)]
          hover:pr-1
          focus:outline-none
          focus:ring-2
          focus:ring-[var(--color-primary)]/40
        "
      >
        <span
          className="
            flex
            h-[120px]
            w-[40px]
            items-center
            justify-center
            sm:h-[135px]
            sm:w-[44px]
          "
        >
          <span
            className="
              flex
              -rotate-90
              items-center
              gap-2
              whitespace-nowrap
              text-[11px]
              font-bold
              tracking-wide
              sm:text-xs
            "
          >
            <FaUniversity className="text-sm" />

            <span>Bank Details</span>
          </span>
        </span>
      </button>

      {/* ========================================================
          BACKDROP
      ======================================================== */}

      <div
        onClick={closePanel}
        className={`
          fixed
          inset-0
          z-[9999]
          bg-[var(--color-nav-dark)]/45
          backdrop-blur-[2px]
          transition-all
          duration-300
          ${
            isOpen
              ? "visible opacity-100"
              : "pointer-events-none invisible opacity-0"
          }
        `}
      />

      {/* ========================================================
          SLIDE PANEL
      ======================================================== */}

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Bank donation details"
        className={`
          fixed
          right-0
          top-0
          z-[10000]
          flex
          h-dvh
          w-[min(430px,92vw)]
          flex-col
          overflow-hidden
          bg-[var(--color-white)]
          shadow-[-15px_0_45px_rgba(0,0,0,0.20)]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div
          className="
            shrink-0
            bg-[var(--color-nav)]
            px-5
            py-5
            sm:px-6
          "
        >
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              {/* Icon */}
              <div
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-[var(--color-primary)]/15
                  text-[var(--color-primary-2)]
                "
              >
                <FaUniversity className="text-lg" />
              </div>

              {/* Heading */}
              <div>
                <h2
                  className="
                    text-base
                    font-bold
                    text-[var(--color-white)]
                    sm:text-lg
                  "
                >
                  Bank Donation
                </h2>

                <p className="mt-0.5 text-[11px] text-white/60 sm:text-xs">
                  Support our work directly
                </p>
              </div>
            </div>

            {/* Close */}
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close bank details"
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-[var(--color-white)]
                transition
                duration-200
                hover:bg-[var(--color-primary)]
              "
            >
              <FaTimes className="text-sm" />
            </button>

          </div>
        </div>

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <div className="min-h-0 flex-1 overflow-y-auto">

          <div className="px-5 py-5 sm:px-6 sm:py-6">

            {/* Account Name */}
            <BankDetail
              label="Account Name"
              value={bankDetails.accountName}
            />

            {/* Account Number */}
            <BankDetail
              label="Account Number"
              value={bankDetails.accountNumber}
              copyable
              copied={copied === "accountNumber"}
              onCopy={() =>
                copyToClipboard(
                  bankDetails.accountNumber,
                  "accountNumber"
                )
              }
            />

            {/* IFSC */}
            <BankDetail
              label="IFSC Code"
              value={bankDetails.ifsc}
              copyable
              copied={copied === "ifsc"}
              onCopy={() =>
                copyToClipboard(
                  bankDetails.ifsc,
                  "ifsc"
                )
              }
            />

            {/* Bank */}
            <BankDetail
              label="Bank"
              value={bankDetails.bankName}
            />

            {/* Branch */}
            <BankDetail
              label="Branch"
              value={bankDetails.branch}
            />

            {/* Address */}
            <BankDetail
              label="Branch Address"
              value={bankDetails.address}
              multiline
            />

          </div>
        </div>

        {/* ======================================================
            FOOTER
        ====================================================== */}

        <div
          className="
            shrink-0
            border-t
            border-gray-100
            bg-[var(--color-blue-bg)]
            px-5
            py-4
            sm:px-6
          "
        >
          <button
            type="button"
            onClick={closePanel}
            className="
              group
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-[var(--color-primary)]
              px-5
              py-3
              text-sm
              font-bold
              text-[var(--color-white)]
              shadow-md
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[var(--color-primary-dark)]
            "
          >
            Close

            <FaArrowRight
              className="
                text-xs
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </button>
        </div>

      </aside>
    </>
  );
};


/* ================================================================
   BANK DETAIL
================================================================ */

const BankDetail = ({
  label,
  value,
  copyable = false,
  copied = false,
  onCopy,
  multiline = false,
}) => {
  return (
    <div
      className="
        mb-3
        rounded-xl
        border
        border-gray-100
        bg-[var(--color-white)]
        p-4
        shadow-[0_2px_12px_rgba(0,0,0,0.035)]
        transition
        duration-200
        hover:border-[var(--color-primary-3)]
      "
    >

      {/* Label */}
      <div className="mb-1.5 flex items-center justify-between gap-3">

        <span
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.16em]
            text-gray-400
            sm:text-[10px]
          "
        >
          {label}
        </span>

        {/* Copy */}
        {copyable && (
          <button
            type="button"
            onClick={onCopy}
            className="
              flex
              shrink-0
              items-center
              gap-1.5
              text-[11px]
              font-bold
              text-[var(--color-primary)]
              transition
              duration-200
              hover:text-[var(--color-primary-dark)]
            "
          >
            {copied ? (
              <>
                <FaCheck />
                Copied
              </>
            ) : (
              <>
                <FaCopy />
                Copy
              </>
            )}
          </button>
        )}

      </div>

      {/* Value */}
      <p
        className={`
          text-sm
          font-semibold
          text-[var(--color-accent)]
          ${
            multiline
              ? "leading-5"
              : "break-all tracking-wide"
          }
        `}
      >
        {value || "—"}
      </p>

    </div>
  );
};

export default BankDonationBadge;