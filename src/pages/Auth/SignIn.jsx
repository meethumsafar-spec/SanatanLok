import React from "react";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import Header from "../../components/Header.jsx";
import Footer from "../../components/Footer.jsx";
import { Link } from "react-router-dom";

function SignIn() {
  return (
    <>
      <Header />

      <section className="min-h-[85vh] flex items-center justify-center bg-[var(--color-blue-bg)] px-4 py-16">
        <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-white grid lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#ff7a00] via-[#ff8f1f] to-[#ffb347] text-white p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full"></div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">
                Welcome Back!
              </h2>

              <p className="text-white/90 leading-7">
                Sign in to continue your journey with us. Access your
                dashboard, manage your profile, and stay connected with the
                Sanatan community.
              </p>

              <div className="mt-10">
                <div className="w-20 h-1 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="p-8 md:p-12">
            <div className="max-w-md mx-auto">
              <h3 className="text-3xl font-bold text-[#5a0d0d]">
                Sign In
              </h3>

              <p className="text-gray-500 mt-2">
                Please login to your account.
              </p>

              <form className="mt-8 space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-6)] transition"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                    <input
                      type="password"
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-6)] transition"
                    />
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="accent-[var(--color-primary)]"
                    />
                    Remember Me
                  </label>

                  <Link
                    to="/auth/forgot-password"
                    className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-medium"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-[var(--color-primary-bright)] to-[var(--color-primary-2)] hover:from-[var(--color-primary-dark)] hover:to-[var(--color-primary-2)] text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Sign In
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Divider */}
                <div className="flex items-center">
                  <div className="flex-1 h-px bg-gray-300"></div>
                  <span className="px-4 text-sm text-gray-400">OR</span>
                  <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                {/* Register */}
                <p className="text-center text-gray-600">
                  Don't have an account?{" "}
                  <Link
                    to="/auth/sign-up"
                    className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-semibold"
                  >
                    Create Account
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default SignIn;