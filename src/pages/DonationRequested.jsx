import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaHeart,
  FaHandsHelping,
  FaArrowRight,
  FaHome,
  FaQrcode,
  FaCopy,
  FaMobileAlt,
  FaShieldAlt,
  FaLock,
  FaClock,
  FaRupeeSign,
  FaCheck,
  FaInfoCircle,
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

        <main className="relative flex min-h-[calc(100vh-160px)] items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 py-16 sm:px-6 lg:px-8">

          {/* Background Decorations */}
          <div className="pointer-events-none absolute left-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-green-100/50 blur-3xl" />

          <div className="pointer-events-none absolute bottom-[-120px] right-[-120px] h-[350px] w-[350px] rounded-full bg-yellow-100/40 blur-3xl" />

          <div className="relative mx-auto w-full max-w-2xl text-center">

            <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-red-50 shadow-inner">

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500 text-white shadow-lg">
                <FaQrcode className="text-4xl" />
              </div>

            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[var(--color-gold)] sm:text-sm">
              Payment Session
            </p>

            <h1 className="text-3xl font-extrabold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              Payment Session Not Found
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
              We couldn't find an active donation payment session.
              Please return to the donation page and generate a new
              payment QR code.
            </p>

            <div className="mt-10 flex justify-center">

              <Link
                to="/donation"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-[var(--color-primary)]
                  px-8
                  py-4
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                <FaHeart className="text-sm transition-transform duration-300 group-hover:scale-125" />

                Start Donation

                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

            </div>

          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="relative min-h-[calc(100vh-160px)] overflow-hidden bg-[var(--color-background)] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* =========================================================
            BACKGROUND DECORATION
        ========================================================== */}

        <div className="pointer-events-none absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-green-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-yellow-100/40 blur-3xl" />

        <div className="pointer-events-none absolute left-1/2 top-[35%] h-[250px] w-[250px] -translate-x-1/2 rounded-full bg-green-50/50 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">

          {/* =========================================================
              SUCCESS HEADER
          ========================================================== */}

          <div className="text-center">

            {/* Success Icon */}
            <div className="relative mx-auto mb-7 h-24 w-24">

              <div className="absolute inset-0 animate-ping rounded-full bg-green-200/50" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-green-100 shadow-xl">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg">
                  <FaCheckCircle className="text-3xl" />
                </div>

              </div>

            </div>

            {/* Badge */}
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[var(--color-primary)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-primary)]" />
              Donation Request Received
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              Complete Your Donation
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-muted)] sm:text-base lg:text-lg">
              Your generosity helps us continue our mission.
              Scan the secure QR code below to complete your UPI donation.
            </p>

          </div>

          {/* =========================================================
              MAIN PAYMENT CARD
          ========================================================== */}

          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[28px] border border-green-100 bg-white shadow-[0_20px_70px_rgba(0,0,0,0.08)]">

            {/* Top Status Bar */}
            <div className="flex flex-col gap-3 border-b border-green-100 bg-gradient-to-r from-green-50 via-white to-green-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-[var(--color-primary)]">
                  <FaLock className="text-xs" />
                </div>

                <div>
                  <p className="text-xs font-bold text-[var(--color-text)]">
                    Secure UPI Payment
                  </p>

                  <p className="text-[10px] text-[var(--color-text-muted)] sm:text-xs">
                    Your payment information is protected
                  </p>
                </div>

              </div>

              <div className="flex w-fit items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1.5 text-xs font-bold text-yellow-700">
                <FaClock className="text-[10px]" />
                Payment Pending
              </div>

            </div>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

              {/* =====================================================
                  LEFT — QR SECTION
              ====================================================== */}

              <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-green-100 p-6 sm:p-10 lg:border-b-0 lg:border-r">

                {/* Decorative circles */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full border-[25px] border-green-50" />

                <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full border-[25px] border-yellow-50" />

                <div className="relative text-center">

                  <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-[var(--color-primary)]">

                    <FaQrcode className="text-sm" />

                    <span className="text-xs font-bold uppercase tracking-wider">
                      Scan & Pay
                    </span>

                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold text-[var(--color-text)]">
                    Make Your Contribution
                  </h2>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-text-muted)]">
                    Open your preferred UPI app and scan the QR code
                    to securely complete your donation.
                  </p>

                </div>

                {/* QR Frame */}
                <div className="relative mt-7">

                  {/* Animated scan line */}
                  <div className="pointer-events-none absolute inset-5 z-10 overflow-hidden rounded-lg">
                    <div className="absolute left-0 right-0 top-0 h-[2px] animate-[scan_2.5s_ease-in-out_infinite] bg-[var(--color-primary)] opacity-40" />
                  </div>

                  <div className="relative rounded-[26px] border border-gray-200 bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.10)] sm:p-5">

                    {/* Corner decorations */}
                    <div className="absolute left-2 top-2 h-7 w-7 rounded-tl-xl border-l-4 border-t-4 border-[var(--color-primary)]" />

                    <div className="absolute right-2 top-2 h-7 w-7 rounded-tr-xl border-r-4 border-t-4 border-[var(--color-primary)]" />

                    <div className="absolute bottom-2 left-2 h-7 w-7 rounded-bl-xl border-b-4 border-l-4 border-[var(--color-primary)]" />

                    <div className="absolute bottom-2 right-2 h-7 w-7 rounded-br-xl border-b-4 border-r-4 border-[var(--color-primary)]" />

                    <div className="rounded-xl bg-white p-2">

                      <img
                        src={qr}
                        alt="UPI Payment QR Code"
                        className="h-[250px] w-[250px] object-contain sm:h-[290px] sm:w-[290px]"
                      />

                    </div>

                  </div>

                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">

                  <FaShieldAlt className="text-[var(--color-primary)]" />

                  <span>
                    Secure UPI payment
                  </span>

                </div>

                <p className="mt-2 text-center text-[11px] leading-5 text-[var(--color-text-muted)]">
                  Please verify the amount and transaction reference
                  before completing your payment.
                </p>

              </div>

              {/* =====================================================
                  RIGHT — PAYMENT INFORMATION
              ====================================================== */}

              <div className="p-6 sm:p-10">

                {/* Section Header */}
                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-[var(--color-primary)]">
                    <FaHandsHelping className="text-lg" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[var(--color-gold)]">
                      Your Contribution
                    </p>

                    <h2 className="text-xl font-extrabold text-[var(--color-text)]">
                      Payment Details
                    </h2>
                  </div>

                </div>

                {/* Amount Card */}
                <div className="relative mt-7 overflow-hidden rounded-2xl bg-[var(--color-primary)] p-6 text-white shadow-lg">

                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full border-[18px] border-white/10" />

                  <div className="absolute -bottom-12 -left-12 h-28 w-28 rounded-full border-[18px] border-white/10" />

                  <div className="relative">

                    <div className="flex items-center gap-2 text-white/70">
                      <FaRupeeSign className="text-xs" />

                      <p className="text-xs font-semibold uppercase tracking-wider">
                        Donation Amount
                      </p>
                    </div>

                    <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
                      ₹{Number(amount).toLocaleString("en-IN")}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-xs text-white/75">
                      <FaCheckCircle />

                      <span>
                        Fixed payment amount
                      </span>
                    </div>

                  </div>

                </div>

                {/* Transaction Reference */}
                <div className="mt-6">

                  <div className="mb-2 flex items-center justify-between">

                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                      Transaction Reference
                    </p>

                    <span className="text-[10px] font-medium text-[var(--color-text-muted)]">
                      Keep this safe
                    </span>

                  </div>

                  <div className="group flex items-center justify-between gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-4 transition-all hover:border-green-200">

                    <div className="min-w-0">

                      <p className="truncate font-mono text-base font-extrabold tracking-wider text-[var(--color-primary)]">
                        {transactionId}
                      </p>

                      <p className="mt-1 text-[10px] text-[var(--color-text-muted)]">
                        Use this reference for payment assistance.
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={copyTransactionId}
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-white
                        text-[var(--color-primary)]
                        shadow-sm
                        transition-all
                        duration-300
                        hover:bg-[var(--color-primary)]
                        hover:text-white
                        hover:shadow-md
                      "
                      title="Copy transaction ID"
                    >
                      {copied ? (
                        <FaCheck className="text-xs" />
                      ) : (
                        <FaCopy className="text-xs" />
                      )}
                    </button>

                  </div>

                </div>

                {/* Steps */}
                <div className="mt-7">

                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-text)]">
                    <FaMobileAlt className="text-[var(--color-primary)]" />
                    How to complete your payment
                  </h3>

                  <div className="mt-5 space-y-4">

                    {/* Step 1 */}
                    <div className="flex gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xs font-extrabold text-[var(--color-primary)]">
                        01
                      </div>

                      <div className="pt-0.5">
                        <p className="text-sm font-bold text-[var(--color-text)]">
                          Open your UPI app
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[var(--color-text-muted)]">
                          Open Google Pay, PhonePe, Paytm, BHIM or
                          another supported UPI application.
                        </p>
                      </div>

                    </div>

                    {/* Step 2 */}
                    <div className="flex gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xs font-extrabold text-[var(--color-primary)]">
                        02
                      </div>

                      <div className="pt-0.5">
                        <p className="text-sm font-bold text-[var(--color-text)]">
                          Scan this QR code
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[var(--color-text-muted)]">
                          Scan the QR code shown on the left side of
                          this page.
                        </p>
                      </div>

                    </div>

                    {/* Step 3 */}
                    <div className="flex gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xs font-extrabold text-[var(--color-primary)]">
                        03
                      </div>

                      <div className="pt-0.5">
                        <p className="text-sm font-bold text-[var(--color-text)]">
                          Verify & complete payment
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[var(--color-text-muted)]">
                          Confirm the amount and transaction details
                          before authorizing the payment.
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Important Notice */}
                <div className="mt-7 flex gap-3 rounded-2xl border border-yellow-100 bg-yellow-50 p-4">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-yellow-600 shadow-sm">
                    <FaInfoCircle className="text-xs" />
                  </div>

                  <div>

                    <p className="text-xs font-bold text-yellow-800">
                      Important
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-yellow-700">
                      Please pay the exact amount shown above and
                      retain your UPI payment confirmation for your
                      records.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* =========================================================
              SAME PHONE NOTICE
          ========================================================== */}

          <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[var(--color-primary)]">
                <FaMobileAlt />
              </div>

              <div>

                <h3 className="text-sm font-extrabold text-[var(--color-text)]">
                  Paying from the same phone?
                </h3>

                <p className="mt-1 text-xs leading-5 text-[var(--color-text-muted)] sm:text-sm">
                  If your UPI app and this page are on the same device,
                  use another phone to scan this QR code, or use the
                  payment option provided by your UPI application.
                </p>

              </div>

            </div>

          </div>

          {/* =========================================================
              THANK YOU MESSAGE
          ========================================================== */}

          <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-3 text-[var(--color-primary)]">

            <FaHeart className="shrink-0 text-xs sm:text-sm" />

            <p className="text-center text-sm font-semibold leading-6 sm:text-base">
              Every contribution, big or small, helps us create a
              meaningful difference.
            </p>

            <FaHeart className="shrink-0 text-xs sm:text-sm" />

          </div>

          {/* =========================================================
              ACTION BUTTONS
          ========================================================== */}

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/"
              className="
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[var(--color-primary)]
                px-7
                py-3.5
                text-sm
                font-bold
                text-white
                shadow-md
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
                sm:w-auto
              "
            >
              <FaHome className="text-xs" />
              Back to Home
            </Link>

            <Link
              to="/campaigns"
              className="
                group
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[var(--color-primary)]
                bg-white
                px-7
                py-3.5
                text-sm
                font-bold
                text-[var(--color-primary)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[var(--color-primary)]
                hover:text-white
                sm:w-auto
              "
            >
              Explore Our Campaigns

              <FaArrowRight
                className="
                  text-xs
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>

          </div>

          {/* =========================================================
              FOOTER NOTE
          ========================================================== */}

          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 text-center">

            <FaShieldAlt className="shrink-0 text-xs text-[var(--color-primary)]" />

            <p className="text-[10px] leading-5 text-[var(--color-text-muted)] sm:text-xs">
              Please retain your transaction reference{" "}
              <strong className="font-bold text-[var(--color-primary)]">
                {transactionId}
              </strong>{" "}
              for future payment-related assistance.
            </p>

          </div>

        </div>

      </main>

      <Footer />

      {/* Scan Animation */}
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
