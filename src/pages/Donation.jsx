import React, { useLayoutEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FaHeart,
  FaHandsHelping,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaArrowLeft,
  FaRupeeSign,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaLock,
  FaOm,
  FaPrayingHands,
  FaMapMarkerAlt,
  FaBuilding,
  FaIdCard,
  FaCalendarAlt,
  FaGraduationCap,
  FaUsers,
  FaLandmark,
} from "react-icons/fa";

import { usePayment } from "../context/PaymentContext";
import axios from "../utils/axios";
import Toast from "../utils/Toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useDonationPayment } from "../context/DonationPaymentContext";

// ============================================================
// CHANGE THIS IMAGE PATH TO YOUR ACTUAL DONATION HERO IMAGE
// ============================================================
import DonationHeroBg from "../assets/donation.png";
import BankDonationBadge from "../components/BankDonationBadge";
import { sendOTP, verifyOTP } from "../utils/sms";

function Donation() {
  const navigate = useNavigate();

  const paymentNotification =
    import.meta.env.VITE_PAYMENT_NOTIFICATION === "true";

  const { isAuthenticated, user } = useAuth();
  const { setUserDetails, setAmount } = usePayment();
  const { setDonationPayment } = useDonationPayment();

  // ==========================================================
  // STEP
  // ==========================================================

  const [step, setStep] = useState(1);

  // ==========================================================
  // DONATION DATA
  // ==========================================================

  const suggestedAmounts = [501, 1100, 2100, 5100, 11000];

  const [selectedAmount, setSelectedAmount] = useState(1100);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",

    frequency: "one-time",

    address1: "",
    address2: "",
    zip: "",
    pan: "",

    isCompanyDonation: false,
    companyName: "",
  });

  // ==========================================================
  // AUTH USER PREFILL
  // ==========================================================

  useLayoutEffect(() => {
    if (isAuthenticated) {
      setFormData((prev) => ({
        ...prev,
        name: `${user?.firstName || ""} ${
          user?.lastName || ""
        }`.trim(),
        email: user?.email || "",
        mobile: user?.phone || user?.mobile || "",
      }));
    }
  }, [isAuthenticated, user]);

  // ==========================================================
  // AMOUNT
  // ==========================================================

  const handleSuggestedAmount = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmount = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const finalAmount = customAmount
    ? Number(customAmount)
    : selectedAmount || 0;

  // ==========================================================
  // FORM CHANGE
  // ==========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // FREQUENCY
  // ==========================================================

  const handleFrequencyChange = (frequency) => {
    setFormData((prev) => ({
      ...prev,
      frequency,
    }));
  };

  // ==========================================================
  // COMPANY
  // ==========================================================

  const handleCompanyToggle = (enabled) => {
    setFormData((prev) => ({
      ...prev,
      isCompanyDonation: enabled,
      companyName: enabled ? prev.companyName : "",
    }));
  };

  // ==========================================================
  // STEP 1 -> STEP 2
  // ==========================================================

  const handleNextStep = () => {
    if (!finalAmount || finalAmount < 1) {
      Toast.warn("Please enter a valid donation amount.");
      return;
    }

    if (
      formData.isCompanyDonation &&
      !formData.companyName.trim()
    ) {
      Toast.warn("Please enter the company / organization name.");
      return;
    }

    setStep(2);
  };

  // ==========================================================
  // PAYMENT REQUEST
  // ==========================================================

  const sendDonationRequest = async (payload) => {
    try {
      setLoading(true);

      const response = await axios.post(
        "/user/donation-request",
        payload
      );

      const { success, message, data } = response?.data;

      if (!success) {
        Toast.error(message);
        return;
      }

      Toast.success(
        "Payment page is being opened. Please complete the payment."
      );

      setDonationPayment(data);

      navigate("/donation-requested");
    } catch (error) {
      console.error(error);

      Toast.error(
        "Could not connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const [otpSend, setOTPSend] = useState(false);
  const [otp, setOTP] = useState("");
  const [otpError, setOTPError] = useState("");
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [otpTempToken, setOtpTempToken] = useState("");
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [isVerifyingOTP, setIsVerifyingOTP] = useState(false);

  const handleSendOTP = async () => {
    const phone = formData.mobile.trim();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      Toast.warn("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsSendingOTP(true);
    setOTPError("");

    try {
      const response = await sendOTP({ phone: `+91${phone}` });

      if (!response.statusCode || !response.data?.tempToken) {
        Toast.error(
          response.statusCode
            ? "Unable to start phone verification. Please try again."
            : response.message
        );
        return;
      }

      setOtpTempToken(response.data.tempToken);
      setOTPSend(true);
      setOTP("");
      Toast.success("OTP sent to your phone number.");
    } finally {
      setIsSendingOTP(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!/^\d{6}$/.test(otp)) {
      setOTPError("Please enter the 6-digit OTP.");
      return;
    }

    setIsVerifyingOTP(true);
    setOTPError("");

    try {
      const response = await verifyOTP({
        tempToken: otpTempToken,
        otp,
      });

      if (!response.statusCode) {
        setOTPError(response.message);
        return;
      }

      setIsPhoneVerified(true);
      setOTPSend(false);
      setOtpTempToken("");
      setOTP("");
      Toast.success("Phone number verified successfully.");
    } finally {
      setIsVerifyingOTP(false);
    }
  };

  // ==========================================================
  // FINAL DONATION
  // ==========================================================

  const handleDonate = (e) => {
    e.preventDefault();

    if (!finalAmount || finalAmount < 1) {
      Toast.warn("Please enter a valid donation amount.");
      setStep(1);
      return;
    }

    if (
      !formData.name.trim() ||
      // !formData.email.trim() ||
      !formData.mobile.trim()
    ) {
      Toast.warn("Please fill in your required information.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      Toast.warn(
        "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    if (!isPhoneVerified){
      Toast.warn("Please verify your phone number.");
      return;
    }

    if (
      formData.pan &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(formData.pan)
    ) {
      Toast.warn("Please enter a valid PAN number.");
      return;
    }

    if (
      formData.isCompanyDonation &&
      !formData.companyName.trim()
    ) {
      Toast.warn("Please enter the company / organization name.");
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.mobile,

      frequency: formData.frequency,

      address1: formData.address1,
      address2: formData.address2,
      zip: formData.zip,

      pan: formData.pan,

      isCompanyDonation: formData.isCompanyDonation,

      companyName: formData.isCompanyDonation
        ? formData.companyName
        : "",

      amount: finalAmount,
    };

    setUserDetails(payload);
    setAmount(finalAmount);

    if (paymentNotification) {
      return sendDonationRequest(payload);
    }

    Toast.info(
      "Please wait, the payment page is being opened."
    );

    navigate("/payment-provider");
  };

  // ==========================================================
  // COMMON CLASSES
  // ==========================================================

  const glassInput =
    "h-[48px] w-full rounded-xl border border-white/25 bg-white/[0.10] px-4 text-[12px] font-semibold text-white outline-none backdrop-blur-md transition-all duration-200 placeholder:text-white/60 hover:bg-white/[0.14] focus:border-[var(--color-primary-bright)] focus:bg-white/[0.16] focus:ring-2 focus:ring-[var(--color-primary-bright)]/20";

  const glassIconInput =
    "h-[48px] w-full rounded-xl border border-white/25 bg-white/[0.10] pl-10 pr-4 text-[12px] font-semibold text-white outline-none backdrop-blur-md transition-all duration-200 placeholder:text-white/60 hover:bg-white/[0.14] focus:border-[var(--color-primary-bright)] focus:bg-white/[0.16] focus:ring-2 focus:ring-[var(--color-primary-bright)]/20";

  const glassIcon =
    "absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] text-white/80";

  // ==========================================================
  // JSX
  // ==========================================================

  return (
    <>
      <Header />
      <BankDonationBadge />
      <main className="bg-black">

        {/* =====================================================
            FULL DONATION HERO
        ====================================================== */}

        <section
          className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `url(${DonationHeroBg})`,
          }}
        >

          {/* DARK OVERLAY */}

          <div className="absolute inset-0 bg-black/45" />

          {/* LEFT GRADIENT */}

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/30" />

          {/* BOTTOM GRADIENT */}

          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/75 to-transparent" />

          {/* ORANGE LIGHT */}

          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-[100px]" />

          <div className="absolute right-10 top-1/3 h-72 w-72 rounded-full bg-orange-500/10 blur-[110px]" />

          {/* =================================================
              CONTENT
          ================================================== */}

          <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-[1280px] items-center px-5 py-8 lg:px-8">

            <div className="grid w-full items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] xl:gap-12">

              {/* =================================================
                  LEFT CONTENT
              ================================================= */}

              <div className="max-w-[600px] pb-10 pt-4 text-white lg:pb-16">

                {/* EYEBROW */}

                <div className="mb-4 flex items-center gap-3">

                  <span className="h-px w-8 bg-[var(--color-primary-bright)]" />

                  <span className="text-[9px] font-black uppercase tracking-[0.28em] text-white/90">

                    A Small Gift For A Bigger Tomorrow

                  </span>

                </div>

                {/* TITLE */}

                <h1 className="max-w-[590px] text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-[54px] xl:text-[60px]">

                  Preserving India's

                  <span className="block text-[var(--color-primary-bright)]">

                    Spiritual Heritage

                  </span>

                </h1>

                {/* DESCRIPTION */}

                <p className="mt-5 max-w-[530px] text-sm leading-6 text-white/80 md:text-[15px]">

                  Your support helps us protect our culture,
                  empower communities and build a better
                  future for generations.

                </p>

                {/* INITIATIVES */}

                <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">

                  <div className="flex items-center gap-2">

                    <FaGraduationCap className="text-xl text-[var(--color-primary-bright)]" />

                    <span className="text-[9px] font-bold leading-3.5 text-white/90">

                      Education
                      <br />
                      for All

                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <FaHeart className="text-xl text-[var(--color-primary-bright)]" />

                    <span className="text-[9px] font-bold leading-3.5 text-white/90">

                      Healthcare
                      <br />
                      Support

                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <FaUsers className="text-xl text-[var(--color-primary-bright)]" />

                    <span className="text-[9px] font-bold leading-3.5 text-white/90">

                      Community
                      <br />
                      Development

                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <FaLandmark className="text-xl text-[var(--color-primary-bright)]" />

                    <span className="text-[9px] font-bold leading-3.5 text-white/90">

                      Cultural
                      <br />
                      Preservation

                    </span>

                  </div>

                </div>

                {/* QUOTE */}

                <div className="mt-7 max-w-[300px] rounded-2xl border border-white/20 bg-black/20 px-5 py-4 backdrop-blur-md">

                  <div className="text-2xl font-serif text-white/90">

                    “

                  </div>

                  <p className="font-serif text-[15px] italic leading-5 text-white/90">

                    सेवा ही संस्कार है
                    <br />
                    संस्कार ही सनातन की शक्ति है।

                  </p>

                  <p className="mt-2 text-[9px] font-semibold text-white/60">

                    — SanatanLok Kalyan Foundation

                  </p>

                </div>

                {/* BOTTOM MESSAGE */}

                <div className="mt-7 hidden items-center gap-3 md:flex">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30">

                    <FaPrayingHands className="text-xs text-white" />

                  </div>

                  <div>

                    <p className="font-serif text-sm italic text-white">

                      Our Culture

                    </p>

                    <p className="font-serif text-sm italic text-[var(--color-primary-bright)]">

                      Our Responsibility

                    </p>

                  </div>

                </div>

              </div>

              {/* =================================================
                  RIGHT DONATION CARD
              ================================================== */}

              <div className="relative lg:ml-auto lg:w-full lg:max-w-[570px]">

                {/* GLOW */}

                <div className="absolute -inset-5 rounded-[35px] bg-orange-500/10 blur-3xl" />

                <form
                  onSubmit={handleDonate}
                  className="relative overflow-hidden rounded-[25px] border border-white/30 bg-white/[0.13] shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                >

                  {/* =================================================
                      STEP 1
                  ================================================== */}

                  {step === 1 && (
                    <div className="px-5 pb-5 pt-3 md:px-7 md:pb-6">

                      {/* DONOR TYPE */}

                      <div className="mb-4">

                        <p className="mb-2 text-[10px] font-black text-white/90">

                          I am donating as

                        </p>

                        <div className="grid grid-cols-2 gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleCompanyToggle(false)
                            }
                            className={`flex h-[50px] items-center justify-center gap-2 rounded-xl border transition-all ${
                              !formData.isCompanyDonation
                                ? "border-[var(--color-primary-bright)] bg-white/15 text-white shadow-[0_0_0_1px_rgba(242,108,12,0.3)]"
                                : "border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
                            }`}
                          >

                            <FaUser className="text-sm" />

                            <span className="text-[11px] font-bold">

                              Individual

                            </span>

                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleCompanyToggle(true)
                            }
                            className={`flex h-[50px] items-center justify-center gap-2 rounded-xl border transition-all ${
                              formData.isCompanyDonation
                                ? "border-[var(--color-primary-bright)] bg-white/15 text-white shadow-[0_0_0_1px_rgba(242,108,12,0.3)]"
                                : "border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
                            }`}
                          >

                            <FaBuilding className="text-sm" />

                            <span className="text-[11px] font-bold">

                              Company

                            </span>

                          </button>

                        </div>

                      </div>

                      {/* COMPANY */}

                      {formData.isCompanyDonation && (
                        <div className="mb-4 relative">

                          <FaBuilding className={glassIcon} />

                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="Company Name *"
                            className={glassIconInput}
                          />

                        </div>
                      )}

                      {/* FREQUENCY */}

                      <div className="mb-4">

                        <p className="mb-2 text-[10px] font-black text-white/90">

                          Donation Frequency

                        </p>

                        <div className="grid grid-cols-2 gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleFrequencyChange(
                                "one-time"
                              )
                            }
                            className={`flex h-[47px] items-center justify-center gap-2 rounded-xl border text-[10px] font-bold transition-all ${
                              formData.frequency === "one-time"
                                ? "border-[var(--color-primary-bright)] bg-[var(--color-primary-bright)] text-white"
                                : "border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
                            }`}
                          >

                            <FaHeart />

                            One Time

                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleFrequencyChange(
                                "monthly"
                              )
                            }
                            className={`flex h-[47px] items-center justify-center gap-2 rounded-xl border text-[10px] font-bold transition-all ${
                              formData.frequency === "monthly"
                                ? "border-[var(--color-primary-bright)] bg-[var(--color-primary-bright)] text-white"
                                : "border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
                            }`}
                          >

                            <FaCalendarAlt />

                            Monthly

                          </button>

                        </div>

                      </div>

                      {/* AMOUNT */}

                      <div>

                        <p className="mb-2 text-[10px] font-black text-white/90">

                          Choose Amount

                        </p>

                        <div className="grid grid-cols-3 gap-2">

                          {suggestedAmounts.map((amount) => {

                            const selected =
                              selectedAmount === amount &&
                              !customAmount;

                            return (
                              <button
                                key={amount}
                                type="button"
                                onClick={() =>
                                  handleSuggestedAmount(
                                    amount
                                  )
                                }
                                className={`relative h-[43px] rounded-xl border text-[10px] font-bold transition-all ${
                                  selected
                                    ? "border-[var(--color-primary-bright)] bg-[var(--color-primary-bright)]/20 text-white shadow-[0_0_0_1px_rgba(242,108,12,0.25)]"
                                    : "border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10"
                                }`}
                              >

                                <span className="flex items-center justify-center">

                                  <FaRupeeSign className="mr-0.5 text-[8px]" />

                                  {amount.toLocaleString(
                                    "en-IN"
                                  )}

                                </span>

                                {selected && (
                                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary-bright)] text-[7px] text-white">

                                    <FaCheckCircle />

                                  </span>
                                )}

                              </button>
                            );
                          })}

                        </div>

                        {/* CUSTOM */}

                        <div className="mt-2 flex h-[46px] overflow-hidden rounded-xl border border-white/25 bg-white/[0.10]">

                          <div className="flex w-11 shrink-0 items-center justify-center bg-white/10 text-[var(--color-primary-bright)]">

                            <FaRupeeSign />

                          </div>

                          <input
                            type="text"
                            inputMode="numeric"
                            value={customAmount || selectedAmount || ""}
                            onChange={handleCustomAmount}
                            placeholder="Custom Amount"
                            className="w-full bg-transparent px-3 text-[11px] font-bold text-white outline-none placeholder:text-white/50"
                          />

                        </div>

                      </div>

                      {/* CONTINUE */}

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="group relative mt-3 flex h-[50px] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#f26c0c] to-[#ff8a1d] text-sm font-black text-white shadow-[0_10px_25px_rgba(242,108,12,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_35px_rgba(242,108,12,0.45)]"
                      >

                        <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />

                        <span className="relative flex items-center gap-2">

                          Continue

                          <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />

                        </span>

                      </button>

                    </div>
                  )}

                  {/* =================================================
                      STEP 2
                  ================================================== */}

                  {step === 2 && (
                    <div className="px-5 pb-5 pt-5 md:px-7 md:pb-6">

                      {/* PERSONAL DETAILS */}

                      <div className="grid grid-cols-2 gap-2.5">

                        {/* NAME */}

                        <div className="relative col-span-2">

                          <FaUser className={glassIcon} />

                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name *"
                            className={glassIconInput}
                          />

                        </div>

                        {/* EMAIL */}

                        <div className="relative">

                          <FaEnvelope className={glassIcon} />

                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address"
                            className={glassIconInput}
                          />

                        </div>

                        {/* MOBILE */}

                        {/* <div className="relative">

                          <FaPhoneAlt className={glassIcon} />

                          <input
                            type="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                mobile: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 10),
                              }))
                            }
                            placeholder="Mobile Number *"
                            maxLength={10}
                            inputMode="numeric"
                            className={glassIconInput}
                          />

                        </div> */}
                        <div className="flex items-start gap-2">
                          <div className="relative min-w-0 flex-1">
                            <FaPhoneAlt className={glassIcon} />

                            <input
                              type="tel"
                              name="mobile"
                              value={formData.mobile}
                              disabled={isSendingOTP || isVerifyingOTP || isPhoneVerified}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                                }));

                                setOTPSend(false);
                                setOTP("");
                                setOTPError("");
                                setOtpTempToken("");
                                setIsPhoneVerified(false);
                              }}
                              placeholder="Mobile Number *"
                              maxLength={10}
                              inputMode="numeric"
                              autoComplete="tel-national"
                              className={`${glassIconInput} w-full`}
                            />
                          </div>

                          {!isPhoneVerified ? (
                            <button
                              type="button"
                              onClick={handleSendOTP}
                              disabled={
                                formData.mobile.length !== 10 ||
                                isSendingOTP ||
                                isVerifyingOTP
                              }
                              className="shrink-0 rounded-lg bg-[var(--color-primary)] px-3 py-3 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isSendingOTP ? "Sending..." : "Send OTP"}
                            </button>
                          ) : (
                            <span className="flex shrink-0 items-center gap-1 py-3 text-xs font-semibold text-green-600">
                              <FaCheckCircle aria-hidden="true" />
                              Verified
                            </span>
                          )}
                        </div>

                        {/* ADDRESS 1 */}

                        <div className="relative col-span-2">

                          <FaMapMarkerAlt className={glassIcon} />

                          <input
                            type="text"
                            name="address1"
                            value={formData.address1}
                            onChange={handleChange}
                            placeholder="Address Line 1"
                            className={glassIconInput}
                          />

                        </div>

                        {/* ADDRESS 2 */}

                        <div className="relative">

                          <FaMapMarkerAlt className={glassIcon} />

                          <input
                            type="text"
                            name="address2"
                            value={formData.address2}
                            onChange={handleChange}
                            placeholder="Address Line 2"
                            className={glassIconInput}
                          />

                        </div>

                        {/* PIN */}

                        <div className="relative">

                          <FaMapMarkerAlt className={glassIcon} />

                          <input
                            type="text"
                            name="zip"
                            value={formData.zip}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                zip: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 6),
                              }))
                            }
                            inputMode="numeric"
                            maxLength={6}
                            placeholder="Pin Code"
                            className={glassIconInput}
                          />

                        </div>

                        {/* PAN */}

                        <div className="relative col-span-2">

                          <FaIdCard className={glassIcon} />

                          <input
                            type="text"
                            name="pan"
                            value={formData.pan}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                pan: e.target.value
                                  .toUpperCase()
                                  .slice(0, 10),
                              }))
                            }
                            maxLength={10}
                            placeholder="PAN Number"
                            className={`${glassIconInput} uppercase`}
                          />

                        </div>

                      </div>

                      {/* COMPANY INFO */}

                      {formData.isCompanyDonation && (
                        <div className="mt-2.5 rounded-xl border border-[var(--color-primary-bright)]/30 bg-[var(--color-primary-bright)]/10 px-3 py-2">

                          <div className="flex items-center gap-2">

                            <FaBuilding className="text-[var(--color-primary-bright)]" />

                            <div>

                              <p className="text-[8px] text-white/50">

                                Company / Institution

                              </p>

                              <p className="text-[10px] font-bold text-white">

                                {formData.companyName}

                              </p>

                            </div>

                          </div>

                        </div>
                      )}

                      {/* BUTTONS */}

                      <div className="mt-3 grid grid-cols-[100px_1fr] gap-2">

                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          disabled={loading}
                          className="flex h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 text-[11px] font-bold text-white transition-all hover:bg-white/15 disabled:opacity-50"
                        >

                          <FaArrowLeft className="text-[9px]" />

                          Back

                        </button>

                        <button
                          type="submit"
                          disabled={
                            paymentNotification && loading
                          }
                          className="group relative flex h-[50px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#f26c0c] to-[#ff8a1d] text-[12px] font-black text-white shadow-[0_10px_25px_rgba(242,108,12,0.35)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                        >

                          <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />

                          <span className="relative flex items-center gap-2">

                            {paymentNotification ? (
                              loading ? (
                                "Please wait..."
                              ) : (
                                <>
                                  <FaHeart />

                                  Submit Your Donation

                                  <FaArrowRight className="text-[9px]" />
                                </>
                              )
                            ) : (
                              <>
                                <FaHeart />

                                ₹
                                {finalAmount.toLocaleString(
                                  "en-IN"
                                )}{" "}
                                Donate

                                <FaArrowRight className="text-[9px]" />
                              </>
                            )}

                          </span>

                        </button>

                      </div>

                    </div>
                  )}

                  {/* =================================================
                      SECURITY
                  ================================================== */}

                  <div className="border-t border-white/15 px-5 py-3 md:px-7">

                    <div className="flex items-center justify-center gap-2 text-[8px] text-white/55">

                      <FaLock className="text-[var(--color-primary-bright)]" />

                      Your information is secure and will
                      be kept confidential.

                      <span className="text-white/20">
                        •
                      </span>

                      <FaShieldAlt className="text-[var(--color-primary-bright)]" />

                      Secure Process

                    </div>

                  </div>

                </form>

              </div>

            </div>

          </div>

          {/* =================================================
              SCROLL INDICATOR
          ================================================== */}

          <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/60 lg:flex">

            <div className="h-7 w-4 rounded-full border border-white/40 p-1">

              <div className="mx-auto h-1.5 w-1 rounded-full bg-white/80" />

            </div>

            <span className="text-[7px] uppercase tracking-widest">

              Scroll to explore

            </span>

          </div>

        </section>

      </main>

      {otpSend && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isVerifyingOTP) {
              setIsOtpModalOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donation-otp-title"
            className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={() => !isVerifyingOTP && setOTPSend(false)}
              disabled={isVerifyingOTP}
              aria-label="Close OTP verification"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
            >
              <icon name="x" size="lg" />
            </button>

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
              <FaPhoneAlt className="text-lg text-[var(--color-primary)]" />
            </div>

            <h2 id="donation-otp-title" className="text-lg font-bold text-gray-900">
              Verify your mobile number
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Enter the 6-digit verification code sent to your mobile number to continue with your donation.
            </p>

            <label
              htmlFor="donation-phone-otp"
              className="mb-2 mt-5 block text-sm font-medium text-gray-700"
            >
              Verification code
            </label>

            <input
              id="donation-phone-otp"
              type="text"
              value={otp}
              onChange={(e) => {
                setOTP(e.target.value.replace(/\D/g, "").slice(0, 6));
                setOTPError("");
              }}
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              placeholder="Enter 6-digit OTP"
              aria-invalid={Boolean(otpError)}
              className="h-12 w-full rounded-lg border border-gray-300 px-4 text-center text-lg tracking-[0.4em] text-gray-900 outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10"
            />

            {otpError && (
              <p role="alert" className="mt-2 text-sm text-red-500">
                {otpError}
              </p>
            )}

            <button
              type="button"
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6 || isVerifyingOTP}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isVerifyingOTP ? "Verifying..." : "Verify OTP"}
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-gray-400">
              Never share your verification code with anyone.
            </p>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Donation;