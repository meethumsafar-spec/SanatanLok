import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import axios from "../../utils/axios";

function Forgot() {
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [error, setError] = useState("");

  // ==========================================
  // HANDLE EMAIL CHANGE
  // ==========================================

  const handleChange = (e) => {
    setEmail(e.target.value);
    setError("");
    setSuccess("");
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Email address is required.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "/user/forgot-password",
        {
          email: normalizedEmail,
        }
      );

      if (response?.data?.success) {
        setSuccess(
          response?.data?.message ||
            "Password reset link has been sent to your registered email."
        );
      } else {
        setError(
          response?.data?.message ||
            "Unable to send password reset link."
        );
      }
    } catch (error) {
      console.error("Forgot password error:", error);

      setError(
        error?.response?.data?.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <section className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-[#fff8f2] via-white to-[#fff8f2] px-4 py-16">

        <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl grid lg:grid-cols-2">

          {/* ==========================================
              LEFT
          ========================================== */}

          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#ff7a00] via-[#ff8f1f] to-[#ffb347] text-white p-12 relative overflow-hidden">

            {/* Decorative circles */}

            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full" />

            <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full" />

            <div className="relative z-10">

              <h2 className="text-4xl font-bold">
                Forgot Password?
              </h2>

              <p className="mt-4 text-white/90 leading-7">
                Don't worry. Enter your registered email
                address and we'll send you a secure link
                to reset your password.
              </p>

            </div>
          </div>


          {/* ==========================================
              RIGHT
          ========================================== */}

          <div className="p-8 md:p-12">

            {!success ? (
              <>
                <h2 className="text-3xl font-bold text-[#5a0d0d]">
                  Forgot Password
                </h2>

                <p className="text-gray-500 mt-2">
                  Enter your registered email address to
                  receive a password reset link.
                </p>


                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >

                  {/* EMAIL */}

                  <div>

                    <label className="block mb-2 font-medium text-gray-700">
                      Email Address
                    </label>

                    <div className="relative">

                      <FaEnvelope
                        className="
                          absolute
                          left-4
                          top-1/2
                          -translate-y-1/2
                          text-[var(--color-primary)]
                        "
                      />

                      <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        autoComplete="email"
                        className="
                          w-full
                          pl-11
                          pr-4
                          py-3
                          rounded-lg
                          border
                          border-gray-300
                          focus:border-[var(--color-primary)]
                          focus:ring-2
                          focus:ring-[var(--color-primary-6)]
                          outline-none
                          transition
                        "
                      />

                    </div>

                  </div>


                  {/* ERROR */}

                  {error && (
                    <div className="
                      rounded-lg
                      bg-red-50
                      border
                      border-red-200
                      text-red-600
                      px-4
                      py-3
                      text-sm
                    ">
                      {error}
                    </div>
                  )}


                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      group
                      w-full
                      py-3
                      rounded-lg
                      bg-gradient-to-r
                      from-[var(--color-primary-bright)]
                      to-[var(--color-primary-2)]
                      text-white
                      font-semibold
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:shadow-xl
                      transition
                      disabled:opacity-60
                      disabled:cursor-not-allowed
                    "
                  >

                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Reset Link

                        <FaArrowRight
                          className="
                            group-hover:translate-x-1
                            transition
                          "
                        />
                      </>
                    )}

                  </button>


                  {/* BACK TO LOGIN */}

                  <p className="text-center text-gray-600">

                    Remember your password?{" "}

                    <Link
                      to="/auth/sign-in"
                      className="
                        text-[var(--color-primary)]
                        font-semibold
                        hover:text-[var(--color-primary-dark)]
                      "
                    >
                      Back to Sign In
                    </Link>

                  </p>

                </form>
              </>
            ) : (

              /* ==========================================
                 SUCCESS
              ========================================== */

              <div className="text-center py-6">

                <div className="
                  mx-auto
                  w-16
                  h-16
                  rounded-full
                  bg-green-100
                  flex
                  items-center
                  justify-center
                ">

                  <FaCheckCircle
                    className="text-green-600 text-3xl"
                  />

                </div>


                <h2 className="
                  mt-6
                  text-3xl
                  font-bold
                  text-[#5a0d0d]
                ">
                  Check Your Email
                </h2>


                <p className="
                  mt-3
                  text-gray-500
                  leading-7
                ">
                  {success}
                </p>


                <p className="
                  mt-4
                  text-sm
                  text-gray-400
                ">
                  Please check your inbox and spam folder.
                </p>


                <Link
                  to="/auth/sign-in"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    mt-8
                    px-6
                    py-3
                    rounded-lg
                    bg-[var(--color-primary)]
                    hover:bg-[var(--color-primary-dark)]
                    text-white
                    font-semibold
                    transition
                  "
                >
                  Back to Sign In
                </Link>

              </div>
            )}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Forgot;