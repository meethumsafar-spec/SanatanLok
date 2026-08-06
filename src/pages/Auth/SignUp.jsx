import React from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function SignUp() {
  return (
    <>
      <Header />

      <section className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-[#fff8f2] via-white to-[#fff8f2] px-4 py-16">
        <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl grid lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#ff7a00] via-[#ff8f1f] to-[#ffb347] text-white p-12 relative overflow-hidden">
            <div className="absolute -top-24 -right-20 w-72 h-72 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full"></div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">
                Join Our Community
              </h2>

              <p className="text-white/90 leading-7">
                Create your account and become a part of the Sanatan family.
                Access exclusive content, events and much more.
              </p>

              <div className="mt-10 w-20 h-1 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Right Side */}
          <div className="p-8 md:p-12">
            <div className="max-w-md mx-auto">
              <h3 className="text-3xl font-bold text-[#5a0d0d]">
                Create Account
              </h3>

              <p className="text-gray-500 mt-2">
                Fill in your details to get started.
              </p>

              <form className="mt-8 space-y-5">
                {/* First & Last Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      First Name
                    </label>

                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                      <input
                        type="text"
                        placeholder="First Name"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Last Name
                    </label>

                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                      <input
                        type="text"
                        placeholder="Last Name"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="password"
                      placeholder="Create Password"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />

                    <input
                      type="password"
                      placeholder="Confirm Password"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    />
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-orange-500 mt-1"
                  />
                  <span>
                    I agree to the{" "}
                    <span className="text-orange-500 font-medium">
                      Terms & Conditions
                    </span>
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full py-3 rounded-lg bg-gradient-to-r from-[#ff7a00] to-[#ff9f1a] hover:from-[#ff6800] hover:to-[#ff8800] text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Create Account
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Login */}
                <p className="text-center text-gray-600">
                  Already have an account?{" "}
                  <Link
                    to="/auth/sign-in"
                    className="text-orange-500 font-semibold hover:text-orange-600"
                  >
                    Sign In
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

export default SignUp;