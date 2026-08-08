import React from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaArrowRight,
  FaKey,
} from "react-icons/fa";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function Forgot() {
  const otpRefs = React.useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;

    if (!/^\d?$/.test(value)) return;

    if (value && index < 5) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !e.target.value &&
      index > 0
    ) {
      otpRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    paste.split("").forEach((digit, i) => {
      if (otpRefs.current[i]) {
        otpRefs.current[i].value = digit;
      }
    });

    if (paste.length) {
      otpRefs.current[Math.min(paste.length - 1, 5)].focus();
    }
  };

  return (
    <>
      <Header />

      <section className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-[#fff8f2] via-white to-[#fff8f2] px-4 py-16">
        <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl grid lg:grid-cols-2">
          {/* Left */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#ff7a00] via-[#ff8f1f] to-[#ffb347] text-white p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full"></div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold">
                Forgot Password?
              </h2>

              <p className="mt-4 text-white/90 leading-7">
                Enter your registered email address and verify the
                6-digit OTP to reset your password securely.
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold text-[#5a0d0d]">
              Reset Password
            </h2>

            <p className="text-gray-500 mt-2">
              Enter your email and OTP.
            </p>

            <form className="mt-8 space-y-6">
              {/* Email */}
              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-6)] outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                className="w-full py-3 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold transition"
              >
                Send OTP
              </button>

              {/* OTP */}
              <div>
                <label className="block mb-3 font-medium">
                  Enter 6 Digit OTP
                </label>

                <div
                  className="flex justify-between gap-2"
                  onPaste={handlePaste}
                >
                  {[...Array(6)].map((_, index) => (
                    <input
                      key={index}
                      ref={(el) => (otpRefs.current[index] = el)}
                      maxLength={1}
                      type="text"
                      onChange={(e) =>
                        handleChange(e, index)
                      }
                      onKeyDown={(e) =>
                        handleKeyDown(e, index)
                      }
                      className="w-12 h-12 border rounded-lg text-center text-xl font-bold outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-6)]"
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="group w-full py-3 rounded-lg bg-gradient-to-r from-[var(--color-primary-bright)] to-[var(--color-primary-2)] text-white font-semibold flex items-center justify-center gap-2 hover:shadow-xl transition"
              >
                Verify OTP
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </button>

              <p className="text-center text-gray-600">
                Remember your password?{" "}
                  <Link
                  to="/signin"
                  className="text-[var(--color-primary)] font-semibold hover:text-[var(--color-primary-dark)]"
                >
                  Back to Sign In
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Forgot;