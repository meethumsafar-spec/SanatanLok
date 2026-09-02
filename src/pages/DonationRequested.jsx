import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaHeart,
  FaHandsHelping,
  FaArrowRight,
  FaQrcode,
  FaCopy,
  FaShieldAlt,
  FaLock,
  FaClock,
  FaRupeeSign,
  FaCheck,
} from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../utils/Toast";
import { useDonationPayment } from "../context/DonationPaymentContext";

const DonationRequested = () => {
  const { paymentData } = useDonationPayment();

  const [copied, setCopied] = useState(false);

  const { qr, transactionId, amount } = paymentData || {};

  const copyTransactionId = async () => {
    if (!transactionId) return;

    try {
      await navigator.clipboard.writeText(transactionId);

      setCopied(true);
      Toast.success("Transaction ID copied successfully.");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      Toast.error(
        "Failed to copy transaction ID. Please copy it manually."
      );
    }
  };

  /*
   * Payment information missing
   */
  if (!qr || !transactionId || !amount) {
    return (
      <>
        <Header />

        <main className="relative flex min-h-[calc(100vh-150px)] items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 py-10 sm:px-6">
          {/* Background */}
          <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-green-100/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-yellow-100/40 blur-3xl" />

          <div className="relative w-full max-w-xl text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-white shadow-lg">
                <FaQrcode className="text-3xl" />
              </div>
            </div>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[2px] text-[var(--color-gold)]">
              Payment Session
            </p>

            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-[var(--color-text)] sm:text-4xl">
              Payment Session Not Found
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[var(--color-text-muted)] sm:text-base">
              We couldn't find an active donation payment session.
              Please return to the donation page and generate a new
              payment QR code.
            </p>

            <Link
              to="/donation"
              className="group mx-auto mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-primary)] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <FaHeart className="text-xs transition-transform duration-300 group-hover:scale-125" />
              Start Donation
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="relative min-h-[calc(100vh-150px)] overflow-hidden bg-[var(--color-background)] px-3 py-5 sm:px-5 sm:py-7 lg:px-6">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-green-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-yellow-100/40 blur-3xl" />

        <div className="relative mx-auto w-full max-w-5xl">
          {/* =====================================================
              HEADER
          ====================================================== */}
          <div className="mb-5 text-center sm:mb-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-[var(--color-primary)] shadow-sm sm:h-14 sm:w-14">
              <FaCheckCircle className="text-2xl sm:text-3xl" />
            </div>

            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[1.4px] text-[var(--color-primary)] sm:text-[10px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-primary)]" />
              Donation Request Received
            </div>

            <h1 className="mt-2 text-2xl font-extrabold leading-tight text-[var(--color-text)] sm:text-3xl lg:text-4xl">
              Complete Your Donation
            </h1>

            <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-[var(--color-text-muted)] sm:text-sm">
              Scan the secure QR code below to complete your UPI
              donation.
            </p>
          </div>

          {/* =====================================================
              PAYMENT CARD
          ====================================================== */}
          <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
            {/* Status Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-green-100 bg-gradient-to-r from-green-50 via-white to-green-50 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-[var(--color-primary)]">
                  <FaLock className="text-[10px]" />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-[var(--color-text)] sm:text-xs">
                    Secure UPI Payment
                  </p>

                  <p className="hidden text-[9px] text-[var(--color-text-muted)] sm:block">
                    Your payment information is protected
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-1 text-[9px] font-bold text-yellow-700 sm:px-3 sm:text-[10px]">
                <FaClock className="text-[8px]" />
                Payment Pending
              </div>
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* =================================================
                  QR SECTION
              ================================================== */}
              <div className="flex flex-col items-center justify-center border-b border-green-100 px-5 py-5 sm:px-8 sm:py-6 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-[var(--color-primary)]">
                  <FaQrcode className="text-xs" />

                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    Scan & Pay
                  </span>
                </div>

                {/* QR */}
                <div className="relative mt-4 rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] sm:p-4">
                  {/* QR Corner */}
                  <div className="absolute left-1.5 top-1.5 h-5 w-5 rounded-tl-lg border-l-3 border-t-3 border-[var(--color-primary)]" />
                  <div className="absolute right-1.5 top-1.5 h-5 w-5 rounded-tr-lg border-r-3 border-t-3 border-[var(--color-primary)]" />
                  <div className="absolute bottom-1.5 left-1.5 h-5 w-5 rounded-bl-lg border-b-3 border-l-3 border-[var(--color-primary)]" />
                  <div className="absolute bottom-1.5 right-1.5 h-5 w-5 rounded-br-lg border-b-3 border-r-3 border-[var(--color-primary)]" />

                  <div className="rounded-lg bg-white p-1">
                    <img
                      src={qr}
                      alt="UPI Payment QR Code"
                      className="h-[190px] w-[190px] object-contain sm:h-[215px] sm:w-[215px]"
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[var(--color-text-muted)]">
                  <FaShieldAlt className="text-[var(--color-primary)]" />
                  Secure UPI payment
                </div>

                <p className="mt-1 max-w-xs text-center text-[9px] leading-4 text-[var(--color-text-muted)]">
                  Scan the QR code using any UPI app to complete
                  your donation.
                </p>
              </div>

              {/* =================================================
                  PAYMENT DETAILS
              ================================================== */}
              <div className="px-5 py-5 sm:px-8 sm:py-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[var(--color-primary)]">
                    <FaHandsHelping className="text-base" />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[1.4px] text-[var(--color-gold)]">
                      Your Contribution
                    </p>

                    <h2 className="text-lg font-extrabold text-[var(--color-text)]">
                      Payment Details
                    </h2>
                  </div>
                </div>

                {/* Amount */}
                <div className="relative mt-5 overflow-hidden rounded-2xl bg-[var(--color-primary)] px-5 py-4 text-white shadow-md">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border-[14px] border-white/10" />

                  <div className="absolute -bottom-10 -left-8 h-24 w-24 rounded-full border-[14px] border-white/10" />

                  <div className="relative">
                    <div className="flex items-center gap-1.5 text-white/70">
                      <FaRupeeSign className="text-[10px]" />

                      <p className="text-[10px] font-semibold uppercase tracking-wider">
                        Donation Amount
                      </p>
                    </div>

                    <p className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
                      ₹{Number(amount).toLocaleString("en-IN")}
                    </p>

                    <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-white/75">
                      <FaCheckCircle />

                      <span>Fixed payment amount</span>
                    </div>
                  </div>
                </div>

                {/* Transaction */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                      Transaction Reference
                    </p>

                    <span className="text-[9px] text-[var(--color-text-muted)]">
                      Keep this safe
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-green-50/60 p-3">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-sm font-extrabold tracking-wider text-[var(--color-primary)] sm:text-base">
                        {transactionId}
                      </p>

                      <p className="mt-0.5 text-[9px] text-[var(--color-text-muted)]">
                        Use this reference for payment assistance.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={copyTransactionId}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--color-primary)] shadow-sm transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-md"
                      title="Copy transaction ID"
                    >
                      {copied ? (
                        <FaCheck className="text-[10px]" />
                      ) : (
                        <FaCopy className="text-[10px]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Instructions */}
                <div className="mt-4 rounded-xl border border-green-100 bg-green-50/50 p-3">
                  <p className="text-[10px] font-bold text-[var(--color-primary)]">
                    Payment Instructions
                  </p>

                  <div className="mt-1.5 grid gap-1.5 text-[9px] leading-4 text-[var(--color-text-muted)] sm:grid-cols-2">
                    <p>
                      <span className="font-bold text-[var(--color-primary)]">
                        01.
                      </span>{" "}
                      Open your UPI app.
                    </p>

                    <p>
                      <span className="font-bold text-[var(--color-primary)]">
                        02.
                      </span>{" "}
                      Scan the QR code.
                    </p>

                    <p>
                      <span className="font-bold text-[var(--color-primary)]">
                        03.
                      </span>{" "}
                      Verify the amount.
                    </p>

                    <p>
                      <span className="font-bold text-[var(--color-primary)]">
                        04.
                      </span>{" "}
                      Complete the payment.
                    </p>
                  </div>
                </div>

                {/* Bottom Note */}
                <div className="mt-3 flex items-start gap-2 text-[9px] leading-4 text-[var(--color-text-muted)]">
                  <FaShieldAlt className="mt-0.5 shrink-0 text-[var(--color-primary)]" />

                  <p>
                    Please verify the amount and transaction reference
                    before completing your payment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom reassurance */}
          <div className="mt-4 flex items-center justify-center gap-2 text-center text-[9px] text-[var(--color-text-muted)]">
            <FaLock className="text-[var(--color-primary)]" />
            Your donation information is handled securely.
          </div>
        </div>
      </main>

      <Footer />

      <style>
        {`
          @keyframes scan {
            0% {
              transform: translateY(0);
              opacity: 0;
            }

            15% {
              opacity: 0.5;
            }

            50% {
              opacity: 0.7;
            }

            85% {
              opacity: 0.5;
            }

            100% {
              transform: translateY(250px);
              opacity: 0;
            }
          }
        `}
      </style>
    </>
  );
};

export default DonationRequested;