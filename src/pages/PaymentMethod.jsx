import React, { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaRupeeSign,
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";
import { usePayment } from "../context/PaymentContext";

function PaymentMethod() {
  const [selectedProvider, setSelectedProvider] = useState("razorpay");

   const {
    payment,
    setPaymentProvider,
  } = usePayment();

  const handleProvider = (provider) => {
    setSelectedProvider(provider);
    setPaymentProvider(provider);
  };

  // Get these from previous page / API / navigation state

  const providers = [
    {
      id: "razorpay",
      name: "Razorpay",
      description: "Secure payment gateway",
      logo: "https://razorpay.com/favicon.png",
    },
    {
      id: "phonepe",
      name: "PhonePe",
      description: "Fast and secure payment",
      logo: "https://www.phonepe.com/webstatic/1696832916/static/images/favicon.png",
    },
    {
      id: "paytm",
      name: "Paytm",
      description: "Pay securely with Paytm",
      logo: "https://paytm.com/favicon.ico",
    },
    {
      id: "upi",
      name: "UPI",
      description: "Pay using your preferred UPI app",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg",
    },
  ];

  const handleContinue = () => {
    if (!selectedProvider) return;

    const payload = {
      ...payment,
      paymentProvider: selectedProvider,
    };

    console.log("Payment Payload:", payload);

    // Call your payment API here
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#f7faf9]">

        {/* ================= HERO ================= */}
        <section className="bg-[#0c4b2f] py-12 md:py-14">
          <div className="mx-auto max-w-5xl px-6 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9f43]">
              Secure Payment
            </span>

            <h1 className="mt-3 text-3xl font-extrabold text-white md:text-4xl">
              Choose Your Payment Provider
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
              Your details are already saved. Select your preferred
              payment provider to continue.
            </p>

          </div>
        </section>


        {/* ================= PAYMENT ================= */}
        <section className="py-12 md:py-16">

          <div className="mx-auto max-w-5xl px-6">

            <div className="grid gap-7 lg:grid-cols-[1fr_400px]">

              {/* ================= USER DETAILS ================= */}
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">

                <div className="mb-7 flex items-center justify-between">

                  <div>
                    <h2 className="text-2xl font-bold text-[#0c4b2f]">
                      Your Details
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Information provided during registration
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf7f1] text-[#0c4b2f]">
                    <FaUser />
                  </div>

                </div>


                {/* Details */}
                <div className="space-y-3">

                  {/* Name */}
                  <div className="flex items-center gap-4 rounded-2xl bg-[#f8faf9] p-4">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white text-[#0c4b2f] shadow-sm">
                      <FaUser />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Full Name
                      </p>

                      <p className="mt-1 font-semibold text-gray-800">
                        {payment?.user?.name || "N/A"}
                      </p>
                    </div>

                  </div>


                  {/* Email */}
                  <div className="flex items-center gap-4 rounded-2xl bg-[#f8faf9] p-4">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white text-[#0c4b2f] shadow-sm">
                      <FaEnvelope />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Email Address
                      </p>

                      <p className="mt-1 font-semibold text-gray-800">
                        {payment?.user?.email || "N/A"}
                      </p>
                    </div>

                  </div>


                  {/* Phone */}
                  <div className="flex items-center gap-4 rounded-2xl bg-[#f8faf9] p-4">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white text-[#0c4b2f] shadow-sm">
                      <FaPhone />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Phone Number
                      </p>

                      <p className="mt-1 font-semibold text-gray-800">
                        {payment?.user?.phone || "N/A"}
                      </p>
                    </div>

                  </div>


                  {/* Amount */}
                  <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#0c4b2f] p-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#ff9f43]">
                        <FaRupeeSign />
                      </div>

                      <div>
                        <p className="text-xs text-white/50">
                          Payment Amount
                        </p>

                        <p className="mt-1 text-sm font-medium text-white">
                          Total Amount
                        </p>
                      </div>

                    </div>

                    <div className="text-2xl font-extrabold text-white">
                      ₹{Number(payment?.amount || 0).toLocaleString("en-IN")}
                    </div>

                  </div>

                </div>


                {/* Security */}
                <div className="mt-6 flex gap-3 rounded-xl border border-[#0c4b2f]/10 bg-[#0c4b2f]/5 p-4">

                  <FaShieldAlt className="mt-0.5 flex-shrink-0 text-[#0c4b2f]" />

                  <p className="text-xs leading-5 text-gray-600">
                    Your personal information is protected and will only
                    be used for processing and confirming your payment.
                  </p>

                </div>

              </div>


              {/* ================= PROVIDERS ================= */}
              <div className="h-fit rounded-3xl bg-white p-6 shadow-sm md:p-7">

                <div className="mb-6">

                  <h2 className="text-xl font-bold text-[#0c4b2f]">
                    Payment Provider
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Select one provider to continue.
                  </p>

                </div>


                <div className="space-y-3">

                  {providers.map((provider) => {

                    const isSelected =
                      selectedProvider === provider.id;

                    return (
                      <button
                        key={provider.id}
                        type="button"
                        onClick={() =>
                          handleProvider(provider.id)
                        }
                        className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                          isSelected
                            ? "border-[#f26c0c] bg-[#fff7f1] shadow-md"
                            : "border-gray-200 hover:border-[#0c4b2f]/30 hover:bg-gray-50"
                        }`}
                      >

                        {/* Logo */}
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white p-2 shadow-sm">

                          <img
                            src={provider.logo}
                            alt={provider.name}
                            className="max-h-8 max-w-8 object-contain"
                          />

                        </div>


                        {/* Name */}
                        <div className="flex-1">

                          <p className="font-bold text-[#0c4b2f]">
                            {provider.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {provider.description}
                          </p>

                        </div>


                        {/* Check */}
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                            isSelected
                              ? "border-[#f26c0c] bg-[#f26c0c] text-white"
                              : "border-gray-300"
                          }`}
                        >
                          {isSelected && (
                            <FaCheckCircle className="text-xs" />
                          )}
                        </div>

                      </button>
                    );
                  })}

                </div>


                {/* Selected */}
                {selectedProvider && (
                  <div className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                    {
                      providers.find(
                        (p) => p.id === selectedProvider
                      )?.name
                    }{" "}
                    selected
                  </div>
                )}


                {/* Continue */}
                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={!selectedProvider}
                  className={`group mt-5 flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 font-bold text-white transition-all duration-300 ${
                    selectedProvider
                      ? "bg-[#f26c0c] hover:-translate-y-1 hover:bg-[#de6206] hover:shadow-lg"
                      : "cursor-not-allowed bg-gray-300"
                  }`}
                >
                  Continue Payment

                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>

                <p className="mt-4 text-center text-xs text-gray-400">
                  Secure payment • Protected information
                </p>

              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default PaymentMethod;