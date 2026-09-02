import React, { useLayoutEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FaHeart,
  FaHandsHelping,
  FaHandHoldingHeart,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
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
} from "react-icons/fa";

import { usePayment } from "../context/PaymentContext";
import axios from "../utils/axios";
import Toast from "../utils/Toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useDonationPayment } from "../context/DonationPaymentContext";

function Donation() {
  const navigate = useNavigate();

  const paymentNotification =
    import.meta.env.VITE_PAYMENT_NOTIFICATION === "true";

  const { isAuthenticated, user } = useAuth();
  const { setUserDetails, setAmount } = usePayment();
  const { setDonationPayment } = useDonationPayment();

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

  useLayoutEffect(() => {
    if (isAuthenticated) {
      setFormData((prev) => ({
        ...prev,
        name: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
        email: user?.email || "",
        mobile: user?.phone || user?.mobile || "",
      }));
    }
  }, [isAuthenticated, user]);

  const handleSuggestedAmount = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmount = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFrequencyChange = (frequency) => {
    setFormData((prev) => ({
      ...prev,
      frequency,
    }));
  };

  const finalAmount = customAmount
    ? Number(customAmount)
    : selectedAmount || 0;

  const handleCompanyToggle = () => {
    setFormData((prev) => {
      const enabled = !prev.isCompanyDonation;

      return {
        ...prev,
        isCompanyDonation: enabled,
        companyName: enabled ? prev.companyName : "",
      };
    });
  };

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
        "भुगतान पेज पर भेजा जा रहा है। कृपया भुगतान पूरा करें।"
      );

      setDonationPayment(data);
      navigate("/donation-requested");
    } catch (error) {
      console.error(error);

      Toast.error(
        "सर्वर से संपर्क नहीं हो पाया। कृपया पुनः प्रयास करें।"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = (e) => {
    e.preventDefault();

    if (!finalAmount || finalAmount < 1) {
      Toast.warn("कृपया सही दान राशि दर्ज करें।");
      return;
    }

    if (!formData.name || !formData.email || !formData.mobile) {
      Toast.warn("कृपया अपनी आवश्यक जानकारी भरें।");
      return;
    }

    if (!formData.address1.trim()) {
      Toast.warn("कृपया अपना पता दर्ज करें।");
      return;
    }

    if (!formData.zip || formData.zip.length !== 6) {
      Toast.warn("कृपया 6 अंकों का पिन कोड दर्ज करें।");
      return;
    }

    if (
      formData.isCompanyDonation &&
      !formData.companyName.trim()
    ) {
      Toast.warn("कृपया कंपनी / संस्था का नाम दर्ज करें।");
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
      "कृपया प्रतीक्षा करें, भुगतान पेज खोला जा रहा है।"
    );

    navigate("/payment-provider");
  };

  const inputClass =
    "h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 text-[12px] font-medium text-[var(--color-ink)] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[var(--color-primary-2)] focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary-3)]/30";

  const iconInputClass =
    "h-[46px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-[12px] font-medium text-[var(--color-ink)] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[var(--color-primary-2)] focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary-3)]/30";

  const iconClass =
    "absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] text-[var(--color-primary)]";

  return (
    <>
      <Header />

      <main className="min-h-[calc(100vh-80px)] bg-[var(--color-blue-bg)]">

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[var(--color-nav)]">

          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[var(--color-primary)]/15 blur-3xl" />

          <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-[var(--color-primary-bright)]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-6 md:py-7">

            <div className="flex flex-col items-center text-center">

              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-[9px] font-bold tracking-wide text-[var(--color-primary-6)] backdrop-blur">
                <FaPrayingHands />
                सेवा • संस्कार • समर्पण
              </div>

              <h1 className="text-2xl font-black leading-tight text-white md:text-4xl">
                आपका सहयोग,
                <span className="text-[var(--color-primary-bright)]">
                  {" "}किसी का जीवन बदल सकता है
                </span>
              </h1>

              <p className="mt-2 max-w-xl text-[10px] leading-5 text-white/60 md:text-xs">
                शिक्षा, स्वास्थ्य और समाज सेवा के कार्यों में
                आपका योगदान एक नई उम्मीद बन सकता है।
              </p>

            </div>
          </div>
        </section>

        {/* ================= DONATION AREA ================= */}
        <section className="px-3 py-5 md:px-5 md:py-7">

          <div className="mx-auto max-w-6xl">

            <form
              onSubmit={handleDonate}
              className="overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_20px_70px_rgba(18,43,80,0.14)]"
            >

              {/* TOP LINE */}
              <div className="h-1.5 bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-bright)]" />

              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">

                {/* =====================================================
                    LEFT SIDE
                ====================================================== */}
                <div className="p-5 md:p-7">

                  {/* TITLE */}
                  <div className="mb-5 flex items-start justify-between">

                    <div>
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />

                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--color-primary)]">
                          दानकर्ता विवरण
                        </span>
                      </div>

                      <h2 className="text-xl font-black text-[var(--color-nav)]">
                        अपनी जानकारी भरें
                      </h2>

                      <p className="mt-1 text-[10px] text-slate-400">
                        कृपया सही जानकारी दर्ज करें
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary-3)]/45 text-[var(--color-primary)]">
                      <FaHandHoldingHeart />
                    </div>

                  </div>

                  {/* PERSONAL DETAILS */}
                  <div>

                    <div className="mb-2.5 flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--color-blue-bg)] text-[9px] text-[var(--color-primary)]">
                        <FaUser />
                      </div>

                      <span className="text-[10px] font-black text-[var(--color-nav)]">
                        व्यक्तिगत जानकारी
                      </span>
                    </div>

                    <div className="grid gap-2.5 md:grid-cols-2">

                      {/* NAME */}
                      <div className="relative md:col-span-2">
                        <FaUser className={iconClass} />

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="पूरा नाम *"
                          className={iconInputClass}
                        />
                      </div>

                      {/* EMAIL */}
                      <div className="relative">
                        <FaEnvelope className={iconClass} />

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ईमेल पता *"
                          className={iconInputClass}
                        />
                      </div>

                      {/* MOBILE */}
                      <div className="relative">
                        <FaPhoneAlt className={iconClass} />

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
                          placeholder="मोबाइल नंबर *"
                          maxLength={10}
                          inputMode="numeric"
                          className={iconInputClass}
                        />
                      </div>

                    </div>
                  </div>

                  {/* ADDRESS */}
                  <div className="mt-5">

                    <div className="mb-2.5 flex items-center gap-2">

                      <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--color-blue-bg)] text-[9px] text-[var(--color-primary)]">
                        <FaMapMarkerAlt />
                      </div>

                      <span className="text-[10px] font-black text-[var(--color-nav)]">
                        पता विवरण
                      </span>

                    </div>

                    <div className="grid grid-cols-2 gap-2.5">

                      {/* ADDRESS 1 */}
                      <div className="relative">
                        <FaMapMarkerAlt className={iconClass} />

                        <input
                          type="text"
                          name="address1"
                          value={formData.address1}
                          onChange={handleChange}
                          placeholder="पता / मकान नंबर *"
                          className={iconInputClass}
                        />
                      </div>

                      {/* ADDRESS 2 */}
                      <div className="relative">
                        <FaMapMarkerAlt className={iconClass} />

                        <input
                          type="text"
                          name="address2"
                          value={formData.address2}
                          onChange={handleChange}
                          placeholder="क्षेत्र / मोहल्ला"
                          className={iconInputClass}
                        />
                      </div>

                      {/* PIN */}
                      <div className="relative">
                        <FaMapMarkerAlt className={iconClass} />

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
                          placeholder="पिन कोड *"
                          className={iconInputClass}
                        />
                      </div>

                      {/* PAN */}
                      <div className="relative">
                        <FaIdCard className={iconClass} />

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
                          placeholder="पैन नंबर"
                          className={`${iconInputClass} uppercase`}
                        />
                      </div>

                    </div>
                  </div>

                  {/* COMPANY */}
                  <div className="mt-5">

                    <div
                      className={`rounded-xl border p-3 transition-all duration-200 ${
                        formData.isCompanyDonation
                          ? "border-[var(--color-primary)] bg-[var(--color-primary-3)]/20"
                          : "border-slate-200 bg-slate-50/60"
                      }`}
                    >

                      <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-2.5">

                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                              formData.isCompanyDonation
                                ? "bg-[var(--color-primary)] text-white"
                                : "bg-white text-[var(--color-primary)]"
                            }`}
                          >
                            <FaBuilding className="text-xs" />
                          </div>

                          <div>
                            <p className="text-[10px] font-black text-[var(--color-nav)]">
                              कंपनी / संस्था के नाम से दान
                            </p>

                            <p className="mt-0.5 text-[8px] text-slate-400">
                              कंपनी की ओर से दान करना है?
                            </p>
                          </div>

                        </div>

                        {/* SWITCH */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={formData.isCompanyDonation}
                          onClick={handleCompanyToggle}
                          className={`relative h-6 w-11 shrink-0 rounded-full p-0.5 transition-all duration-300 ${
                            formData.isCompanyDonation
                              ? "bg-[var(--color-primary)] shadow-sm"
                              : "bg-slate-300"
                          }`}
                        >
                          <span
                            className={`block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${
                              formData.isCompanyDonation
                                ? "translate-x-5"
                                : "translate-x-0"
                            }`}
                          />
                        </button>

                      </div>

                      {formData.isCompanyDonation && (
                        <div className="relative mt-2.5">

                          <FaBuilding className={iconClass} />

                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            autoFocus
                            placeholder="कंपनी / संस्था का नाम *"
                            className={iconInputClass}
                          />

                        </div>
                      )}

                    </div>

                  </div>

                </div>

                {/* =====================================================
                    RIGHT SIDE
                ====================================================== */}
                <div className="relative bg-gradient-to-br from-[var(--color-blue-bg)] via-white to-[var(--color-primary-3)]/30 p-5 md:p-7">

                  {/* DECORATION */}
                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[var(--color-primary)]/5 blur-3xl" />

                  <div className="relative">

                    {/* AMOUNT TITLE */}
                    <div className="mb-5">

                      <div className="mb-1.5 flex items-center gap-2">

                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[10px] text-white shadow-sm">
                          <FaRupeeSign />
                        </div>

                        <span className="text-[9px] font-black uppercase tracking-[0.15em] text-[var(--color-primary)]">
                          आपका योगदान
                        </span>

                      </div>

                      <h2 className="text-xl font-black text-[var(--color-nav)]">
                        दान राशि चुनें
                      </h2>

                      <p className="mt-1 text-[10px] text-slate-400">
                        अपनी सुविधा के अनुसार राशि चुनें
                      </p>

                    </div>

                    {/* CUSTOM AMOUNT */}
                    <div className="mb-3">

                      <div className="relative flex h-[52px] overflow-hidden rounded-xl border-2 border-slate-200 bg-white shadow-sm transition-all focus-within:border-[var(--color-primary)] focus-within:ring-4 focus-within:ring-[var(--color-primary-3)]/30">

                        <div className="flex w-12 shrink-0 items-center justify-center bg-[var(--color-primary-3)]/40 text-lg font-black text-[var(--color-primary)]">
                          <FaRupeeSign />
                        </div>

                        <input
                          type="text"
                          inputMode="numeric"
                          value={customAmount}
                          onChange={handleCustomAmount}
                          placeholder="अपनी दान राशि लिखें"
                          className="w-full bg-transparent px-4 text-sm font-bold text-[var(--color-nav)] outline-none placeholder:font-medium placeholder:text-slate-400"
                        />

                      </div>

                    </div>

                    {/* FREQUENCY */}
                    <div className="mb-4">

                      <div className="mb-1.5 flex items-center justify-between">

                        <span className="text-[9px] font-bold text-slate-400">
                          दान की आवृत्ति
                        </span>

                        <span className="text-[9px] font-bold text-[var(--color-primary)]">
                          {formData.frequency === "monthly"
                            ? "हर माह"
                            : "एक बार"}
                        </span>

                      </div>

                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-white p-1.5 shadow-sm">

                        <button
                          type="button"
                          onClick={() =>
                            handleFrequencyChange("one-time")
                          }
                          className={`h-10 rounded-lg text-xs font-black transition-all ${
                            formData.frequency === "one-time"
                              ? "bg-[var(--color-primary)] text-white shadow-md"
                              : "text-[var(--color-nav)] hover:bg-[var(--color-blue-bg)]"
                          }`}
                        >
                          एक बार
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleFrequencyChange("monthly")
                          }
                          className={`h-10 rounded-lg text-xs font-black transition-all ${
                            formData.frequency === "monthly"
                              ? "bg-[var(--color-primary)] text-white shadow-md"
                              : "text-[var(--color-nav)] hover:bg-[var(--color-blue-bg)]"
                          }`}
                        >
                          हर माह
                        </button>

                      </div>

                    </div>

                    {/* QUICK AMOUNTS */}
                    <div>

                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[9px] font-bold text-slate-400">
                          सुझाई गई राशि
                        </span>

                        <span className="text-[8px] text-slate-400">
                          तुरंत चुनें
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">

                        {suggestedAmounts.map((amount) => {
                          const isSelected =
                            selectedAmount === amount &&
                            !customAmount;

                          return (
                            <button
                              key={amount}
                              type="button"
                              onClick={() =>
                                handleSuggestedAmount(amount)
                              }
                              className={`relative h-10 rounded-xl border-2 text-[10px] font-black transition-all duration-200 ${
                                isSelected
                                  ? "border-[var(--color-primary)] bg-[var(--color-primary-3)]/50 text-[var(--color-primary-dark)] shadow-sm"
                                  : "border-white bg-white text-[var(--color-nav)] shadow-sm hover:-translate-y-0.5 hover:border-[var(--color-primary-2)]"
                              }`}
                            >
                              <span className="flex items-center justify-center gap-0.5">
                                <FaRupeeSign className="text-[8px]" />
                                {amount.toLocaleString("en-IN")}
                              </span>

                              {isSelected && (
                                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary)] text-[7px] text-white">
                                  <FaCheckCircle />
                                </span>
                              )}
                            </button>
                          );
                        })}

                      </div>

                    </div>

                    {/* TOTAL */}
                    <div className="mt-5 rounded-2xl border border-[var(--color-primary-3)] bg-white p-4 shadow-sm">

                      <div className="flex items-center justify-between">

                        <div>
                          <p className="text-[9px] font-bold text-slate-400">
                            कुल दान राशि
                          </p>

                          <div className="mt-1 flex items-center text-3xl font-black tracking-tight text-[var(--color-nav)]">

                            <FaRupeeSign className="mr-1 text-lg text-[var(--color-primary)]" />

                            {finalAmount.toLocaleString("en-IN")}

                          </div>
                        </div>

                        <div className="text-right">

                          <div className="mb-1 flex h-9 w-9 ml-auto items-center justify-center rounded-full bg-[var(--color-primary-3)]/50 text-[var(--color-primary)]">
                            <FaHeart className="text-xs" />
                          </div>

                          <p className="text-[8px] font-bold text-slate-400">
                            आपका सहयोग
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* DONATE BUTTON */}
                    <button
                      type="submit"
                      disabled={paymentNotification && loading}
                      className="group relative mt-3 flex h-[52px] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-bright)] text-sm font-black text-white shadow-[0_10px_25px_rgba(242,108,12,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_35px_rgba(242,108,12,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
                    >

                      <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-700 group-hover:translate-x-full" />

                      <span className="relative flex items-center justify-center gap-2">

                        {paymentNotification ? (
                          loading ? (
                            "कृपया प्रतीक्षा करें..."
                          ) : (
                            <>
                              <FaHeart />

                              दान अनुरोध भेजें

                              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                            </>
                          )
                        ) : (
                          <>
                            <FaHeart />

                            ₹{finalAmount.toLocaleString("en-IN")} दान करें

                            <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}

                      </span>

                    </button>

                    {/* SECURITY */}
                    <div className="mt-3 flex items-center justify-center gap-1.5 text-[8px] text-slate-400">

                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-sm">
                        <FaLock />
                      </span>

                      सुरक्षित एवं गोपनीय प्रक्रिया

                      <span className="text-slate-300">•</span>

                      <FaShieldAlt className="text-[var(--color-primary)]" />

                      आपकी जानकारी सुरक्षित है

                    </div>

                  </div>
                </div>

              </div>

              {/* FOOTER STRIP */}
              <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-2.5">

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-[8px] text-slate-400">

                  <span className="flex items-center gap-1.5">
                    <FaCheckCircle className="text-[var(--color-primary)]" />
                    सुरक्षित दान
                  </span>

                  <span className="flex items-center gap-1.5">
                    <FaHandsHelping className="text-[var(--color-primary)]" />
                    सेवा में सहयोग
                  </span>

                  <span className="flex items-center gap-1.5">
                    <FaOm className="text-[var(--color-primary)]" />
                    समाज कल्याण
                  </span>

                  <span className="flex items-center gap-1.5">
                    <FaShieldAlt className="text-[var(--color-primary)]" />
                    विश्वसनीय प्रक्रिया
                  </span>

                </div>

              </div>

            </form>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Donation;