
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
} from "react-icons/fa";
import { usePayment } from "../context/PaymentContext";
import Toast from "../utils/Toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Donation() {
  const navigate = useNavigate();
  const { isAuthenticated, accessToken, user } = useAuth();
  const { setUserDetails, setAmount } = usePayment();

  const suggestedAmounts = [501, 1100, 2100, 5100, 11000];

  const [selectedAmount, setSelectedAmount] = useState(1100);
  const [customAmount, setCustomAmount] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  useLayoutEffect(()=>{
    if(isAuthenticated){
      setFormData({
        name: user?.firstName + " " + user?.lastName,
        phone: "",
        email: user?.email,
      });
    }
  },[isAuthenticated]);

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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const finalAmount = customAmount
    ? Number(customAmount)
    : selectedAmount || 0;

  const handleDonate = (e) => {
    e.preventDefault();

    if (!finalAmount || finalAmount < 1) {
      Toast.warn("Please enter a valid donation amount.");
      return;
    }

    if (!formData.name || !formData.email || !formData.mobile) {
      Toast.warn("Please fill all required details.");
      return;
    }

    setUserDetails({
      name:formData.name,
      email: formData.email,
      phone: formData.mobile,
    });

    setAmount(finalAmount);
    Toast.info("Please wait redirecting to payment provider.");
    navigate("/payment-provider")
  };

  return (
    <>
      <Header />

      <main className="bg-[var(--color-blue-bg)]">

        {/* =====================================================
            HERO SECTION
        ====================================================== */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">

          {/* Background Decorations */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-200/30 blur-3xl" />

          <div className="absolute top-20 right-0 w-80 h-80 rounded-full bg-green-200/30 blur-3xl" />

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-orange-100/30 blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-5">

            <div className="max-w-4xl mx-auto text-center">

              {/* Om Icon */}
              <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center text-3xl shadow-xl shadow-orange-200">
                <FaOm />
              </div>

              {/* Badge */}
              <div className="mt-7 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs md:text-sm font-bold tracking-widest uppercase">
                <FaHeart className="text-orange-500" />
                Support Our Mission
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 leading-[1.05]">
                Give With
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700">
                  Seva &amp; Compassion
                </span>
              </h1>

              <p className="max-w-2xl mx-auto mt-6 text-gray-600 text-base md:text-lg leading-8">
                Your contribution helps us serve humanity, preserve our
                cultural heritage, support communities, and create a better
                future for generations to come.
              </p>

              {/* Small Stats */}
              <div className="mt-9 flex flex-wrap justify-center gap-3">

                <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-full shadow-sm border border-gray-100 text-sm font-semibold text-gray-700">
                  <FaShieldAlt className="text-green-600" />
                  Secure Donation
                </div>

                <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-full shadow-sm border border-gray-100 text-sm font-semibold text-gray-700">
                  <FaHandsHelping className="text-orange-500" />
                  Every Contribution Matters
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            DONATION AREA
        ====================================================== */}
        <section className="relative pb-24 px-5">

          <div className="max-w-6xl mx-auto">

            <div className="grid lg:grid-cols-5 gap-8 items-start">

              {/* =================================================
                  LEFT SIDE
              ================================================== */}
              <div className="lg:col-span-2">

                <div className="relative overflow-hidden bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50">

                  {/* Top Gradient */}
                  <div className="h-2 bg-gradient-to-r from-orange-400 via-orange-600 to-green-700" />

                  <div className="p-7 md:p-9">

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center text-3xl">
                      <FaHandHoldingHeart />
                    </div>

                    <h2 className="mt-6 text-3xl font-black text-gray-900">
                      Your Seva Creates Impact
                    </h2>

                    <p className="mt-4 text-gray-600 leading-7">
                      Every contribution becomes a part of something bigger.
                      Together, we can support meaningful initiatives and
                      bring positive change to society.
                    </p>

                    {/* Benefits */}
                    <div className="mt-8 space-y-6">

                      <div className="flex gap-4">

                        <div className="w-11 h-11 shrink-0 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                          <FaHandsHelping />
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900">
                            Serve Humanity
                          </h3>

                          <p className="text-sm text-gray-500 mt-1 leading-6">
                            Support welfare initiatives and community
                            development programs.
                          </p>
                        </div>

                      </div>

                      <div className="flex gap-4">

                        <div className="w-11 h-11 shrink-0 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                          <FaPrayingHands />
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900">
                            Preserve Our Values
                          </h3>

                          <p className="text-sm text-gray-500 mt-1 leading-6">
                            Help preserve culture, traditions and timeless
                            values.
                          </p>
                        </div>

                      </div>

                      <div className="flex gap-4">

                        <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                          <FaHeart />
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900">
                            Build a Better Future
                          </h3>

                          <p className="text-sm text-gray-500 mt-1 leading-6">
                            Create opportunities and hope for future
                            generations.
                          </p>
                        </div>

                      </div>

                    </div>

                    {/* Quote */}
                    <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-100">

                      <div className="flex gap-3">

                        <FaOm className="text-orange-500 text-2xl shrink-0 mt-1" />

                        <p className="text-sm text-gray-700 italic leading-6">
                          "Seva is not just an act of giving, it is an act of
                          gratitude and compassion."
                        </p>

                      </div>

                    </div>

                  </div>
                </div>
              </div>

              {/* =================================================
                  DONATION FORM
              ================================================== */}
              <div className="lg:col-span-3">

                <form
                  onSubmit={handleDonate}
                  className="bg-white rounded-[2rem] shadow-2xl shadow-gray-200/60 border border-gray-100 overflow-hidden"
                >

                  {/* Gradient Header */}
                  <div className="h-2 bg-gradient-to-r from-orange-400 via-orange-600 to-green-700" />

                  <div className="p-7 md:p-10">

                    {/* Heading */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                      <div>
                        <p className="text-orange-600 text-sm font-bold uppercase tracking-widest">
                          Make a Difference
                        </p>

                        <h2 className="mt-2 text-2xl md:text-3xl font-black text-gray-900">
                          Make a Donation
                        </h2>

                        <p className="mt-2 text-gray-500">
                          Choose an amount that feels right for you.
                        </p>
                      </div>

                      <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl">
                        <FaShieldAlt />
                      </div>

                    </div>

                    {/* ==========================================
                        AMOUNT SECTION
                    =========================================== */}
                    <div className="mt-8">

                      <div className="flex items-center justify-between mb-4">

                        <label className="text-sm font-bold text-gray-800">
                          Select Donation Amount
                        </label>

                        <span className="text-xs text-gray-400">
                          INR
                        </span>

                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                        {suggestedAmounts.map((amount) => {

                          const isSelected =
                            selectedAmount === amount && !customAmount;

                          return (
                            <button
                              key={amount}
                              type="button"
                              onClick={() =>
                                handleSuggestedAmount(amount)
                              }
                              className={`relative group py-4 rounded-xl border-2 font-bold transition-all duration-300 ${
                                isSelected
                                  ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600 shadow-lg shadow-orange-100"
                                  : "border-gray-200 text-gray-700 hover:border-orange-300 hover:bg-orange-50"
                              }`}
                            >

                              <span className="flex items-center justify-center gap-1">
                                <FaRupeeSign className="text-sm" />
                                {amount.toLocaleString("en-IN")}
                              </span>

                              {isSelected && (
                                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs shadow-md">
                                  <FaCheckCircle />
                                </span>
                              )}

                            </button>
                          );
                        })}

                      </div>

                      {/* Custom Amount */}
                      <div className="mt-5">

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Or enter your own amount
                        </label>

                        <div
                          className={`flex items-center rounded-xl border-2 overflow-hidden transition-all ${
                            customAmount
                              ? "border-orange-500 ring-4 ring-orange-50"
                              : "border-gray-200 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-50"
                          }`}
                        >

                          <div className="px-5 py-4 bg-gray-50 border-r border-gray-200 text-gray-700">
                            <FaRupeeSign />
                          </div>

                          <input
                            type="text"
                            inputMode="numeric"
                            value={customAmount}
                            onChange={handleCustomAmount}
                            placeholder="Enter custom amount"
                            className="w-full px-5 py-4 outline-none bg-transparent text-lg font-bold text-gray-800 placeholder:text-gray-400"
                          />

                        </div>

                      </div>
                    </div>

                    {/* ==========================================
                        DONOR DETAILS
                    =========================================== */}
                    <div className="mt-8 pt-8 border-t border-gray-100">

                      <div>
                        <h3 className="text-lg font-black text-gray-900">
                          Donor Information
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          Please enter your details to continue.
                        </p>
                      </div>

                      <div className="mt-5 grid md:grid-cols-2 gap-5">

                        {/* Name */}
                        <div className="md:col-span-2">

                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name
                          </label>

                          <div className="relative">

                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter your full name"
                              className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition"
                            />

                          </div>
                        </div>

                        {/* Email */}
                        <div>

                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                          </label>

                          <div className="relative">

                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="you@example.com"
                              className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition"
                            />

                          </div>
                        </div>

                        {/* Mobile */}
                        <div>

                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Mobile Number
                          </label>

                          <div className="relative">

                            <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

                            <input
                              type="tel"
                              name="mobile"
                              value={formData.mobile}
                              onChange={handleChange}
                              placeholder="10 digit mobile number"
                              maxLength={10}
                              className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition"
                            />

                          </div>
                        </div>

                      </div>
                    </div>

                    {/* ==========================================
                        DONATION SUMMARY
                    =========================================== */}
                    <div className="mt-8">

                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 via-white to-green-50 border border-orange-100 p-5">

                        <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-orange-100/60" />

                        <div className="relative flex items-center justify-between">

                          <div>

                            <p className="text-sm text-gray-500">
                              Total Donation
                            </p>

                            <div className="flex items-center mt-1 text-3xl font-black text-gray-900">

                              <FaRupeeSign className="text-2xl" />

                              {finalAmount.toLocaleString("en-IN")}

                            </div>

                          </div>

                          <div className="w-14 h-14 rounded-2xl bg-white shadow-md text-orange-500 flex items-center justify-center text-2xl">
                            <FaHandHoldingHeart />
                          </div>

                        </div>

                      </div>
                    </div>

                    {/* ==========================================
                        DONATE BUTTON
                    =========================================== */}
                    <button
                      type="submit"
                      className="group mt-6 w-full relative overflow-hidden py-4 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg shadow-lg shadow-orange-200 hover:shadow-xl transition-all duration-300"
                    >

                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <FaHeart />

                        Donate ₹
                        {finalAmount.toLocaleString("en-IN")}

                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </span>

                    </button>

                    {/* Security */}
                    <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">

                      <FaLock className="text-green-600" />

                      Secure &amp; encrypted donation process

                    </div>

                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            IMPACT SECTION
        ====================================================== */}
        <section className="relative overflow-hidden py-20 bg-white">

          <div className="absolute top-0 left-0 w-72 h-72 bg-orange-100/40 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto px-5">

            <div className="max-w-2xl mx-auto text-center">

              <div className="inline-flex items-center gap-2 text-orange-600 font-bold uppercase tracking-widest text-sm">
                <FaHeart />
                Your Impact
              </div>

              <h2 className="mt-4 text-3xl md:text-5xl font-black text-gray-900">
                Every Contribution Matters
              </h2>

              <p className="mt-5 text-gray-600 leading-7">
                Your generosity allows us to continue our journey of seva and
                create meaningful impact in communities.
              </p>

            </div>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {/* Card 1 */}
              <div className="group p-6 rounded-2xl bg-orange-50 border border-orange-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100 transition-all duration-300">

                <div className="w-12 h-12 rounded-xl bg-white text-orange-500 flex items-center justify-center text-xl shadow-sm">
                  <FaHandHoldingHeart />
                </div>

                <div className="mt-5 text-3xl font-black text-gray-900">
                  ₹501
                </div>

                <p className="mt-2 text-gray-600 text-sm">
                  A small act of seva can begin a big change.
                </p>

              </div>

              {/* Card 2 */}
              <div className="group p-6 rounded-2xl bg-green-50 border border-green-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-100 transition-all duration-300">

                <div className="w-12 h-12 rounded-xl bg-white text-green-600 flex items-center justify-center text-xl shadow-sm">
                  <FaHandsHelping />
                </div>

                <div className="mt-5 text-3xl font-black text-gray-900">
                  ₹1,100
                </div>

                <p className="mt-2 text-gray-600 text-sm">
                  Support meaningful community initiatives.
                </p>

              </div>

              {/* Card 3 */}
              <div className="group p-6 rounded-2xl bg-blue-50 border border-blue-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100 transition-all duration-300">

                <div className="w-12 h-12 rounded-xl bg-white text-blue-600 flex items-center justify-center text-xl shadow-sm">
                  <FaHeart />
                </div>

                <div className="mt-5 text-3xl font-black text-gray-900">
                  ₹2,100
                </div>

                <p className="mt-2 text-gray-600 text-sm">
                  Help strengthen our ongoing programs.
                </p>

              </div>

              {/* Card 4 */}
              <div className="group p-6 rounded-2xl bg-yellow-50 border border-yellow-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-100 transition-all duration-300">

                <div className="w-12 h-12 rounded-xl bg-white text-yellow-600 flex items-center justify-center text-xl shadow-sm">
                  <FaPrayingHands />
                </div>

                <div className="mt-5 text-3xl font-black text-gray-900">
                  ₹5,100+
                </div>

                <p className="mt-2 text-gray-600 text-sm">
                  Make a larger contribution towards our mission.
                </p>

              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ====================================================== */}
        <section className="py-20 bg-slate-900 relative overflow-hidden">

          <div className="max-w-4xl mx-auto px-5 text-center text-white">

            <div className="mx-auto w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-3xl">
              <FaPrayingHands />
            </div>

            <h2 className="mt-6 text-3xl md:text-5xl font-black">
              Join Us in the Spirit of Seva
            </h2>

            <p className="mt-5 text-orange-50 max-w-2xl mx-auto leading-7">
              Together, our small contributions can become a powerful force for
              positive change.
            </p>

            <div className="mt-7 flex items-center justify-center gap-2 font-bold">
              <FaHeart />
              <span>Thank you for your support.</span>
            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Donation;
