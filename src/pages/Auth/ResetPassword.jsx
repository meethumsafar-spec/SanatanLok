import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";

import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import axios from "../../utils/axios";

function ResetPassword() {

  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  // ==========================================
  // GET TOKEN FROM URL
  // ==========================================

  const token = searchParams.get("token");


  // ==========================================
  // STATES
  // ==========================================

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState(false);


  // ==========================================
  // HANDLE CHANGE
  // ==========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };


  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");


    // ------------------------------------------
    // TOKEN CHECK
    // ------------------------------------------

    if (!token) {

      setError(
        "Invalid or missing password reset link."
      );

      return;
    }


    // ------------------------------------------
    // PASSWORD CHECK
    // ------------------------------------------

    if (!formData.password) {

      setError("Password is required.");

      return;
    }


    if (!formData.confirmPassword) {

      setError(
        "Confirm password is required."
      );

      return;
    }


    // ------------------------------------------
    // PASSWORD LENGTH
    // ------------------------------------------

    if (formData.password.length < 8) {

      setError(
        "Password must be at least 8 characters long."
      );

      return;
    }


    // ------------------------------------------
    // PASSWORD MATCH
    // ------------------------------------------

    if (
      formData.password !==
      formData.confirmPassword
    ) {

      setError(
        "Password and confirm password do not match."
      );

      return;
    }


    setLoading(true);


    try {

      const response = await axios.post(
        "/user/reset-password",

        {
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        },

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      if (response?.data?.success) {

        setSuccess(true);

        setFormData({
          password: "",
          confirmPassword: "",
        });

      } else {

        setError(
          response?.data?.message ||
            "Unable to reset password."
        );
      }

    } catch (error) {

      console.error(
        "Reset password error:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Password reset link is invalid or expired."
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <>
      <Header />


      <section className="
        min-h-[85vh]
        flex
        items-center
        justify-center
        bg-gradient-to-b
        from-[#fff8f2]
        via-white
        to-[#fff8f2]
        px-4
        py-16
      ">

        <div className="
          w-full
          max-w-4xl
          bg-white
          rounded-2xl
          overflow-hidden
          shadow-2xl
          grid
          lg:grid-cols-2
        ">


          {/* ==========================================
              LEFT
          ========================================== */}

          <div className="
            hidden
            lg:flex
            flex-col
            justify-center
            bg-gradient-to-br
            from-[#ff7a00]
            via-[#ff8f1f]
            to-[#ffb347]
            text-white
            p-12
            relative
            overflow-hidden
          ">

            <div className="
              absolute
              -top-20
              -right-20
              w-72
              h-72
              bg-white/10
              rounded-full
            " />

            <div className="
              absolute
              -bottom-24
              -left-20
              w-80
              h-80
              bg-white/10
              rounded-full
            " />


            <div className="relative z-10">

              <h2 className="
                text-4xl
                font-bold
              ">
                Create New Password
              </h2>


              <p className="
                mt-4
                text-white/90
                leading-7
              ">
                Choose a strong password to protect
                your Sanatanlok Kalyan Foundation
                account.
              </p>


              <div className="
                mt-8
                space-y-4
                text-sm
                text-white/90
              ">

                <p>
                  ✓ Use at least 8 characters
                </p>

                <p>
                  ✓ Avoid using easily guessed passwords
                </p>

                <p>
                  ✓ Never share your password with anyone
                </p>

              </div>

            </div>

          </div>


          {/* ==========================================
              RIGHT
          ========================================== */}

          <div className="p-8 md:p-12">


            {!success ? (

              <>

                <h2 className="
                  text-3xl
                  font-bold
                  text-[#5a0d0d]
                ">
                  Reset Password
                </h2>


                <p className="
                  text-gray-500
                  mt-2
                ">
                  Enter your new password below.
                </p>


                {!token && (

                  <div className="
                    mt-6
                    rounded-lg
                    bg-red-50
                    border
                    border-red-200
                    text-red-600
                    px-4
                    py-3
                    text-sm
                  ">
                    Invalid or missing password reset
                    link.
                  </div>

                )}


                <form
                  onSubmit={handleSubmit}
                  className="
                    mt-8
                    space-y-6
                  "
                >


                  {/* ==================================
                      PASSWORD
                  ================================== */}

                  <div>

                    <label className="
                      block
                      mb-2
                      font-medium
                      text-gray-700
                    ">
                      New Password
                    </label>


                    <div className="relative">

                      <FaLock
                        className="
                          absolute
                          left-4
                          top-1/2
                          -translate-y-1/2
                          text-[var(--color-primary)]
                        "
                      />


                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter new password"
                        autoComplete="new-password"
                        className="
                          w-full
                          pl-11
                          pr-12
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


                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            (prev) => !prev
                          )
                        }
                        className="
                          absolute
                          right-4
                          top-1/2
                          -translate-y-1/2
                          text-gray-500
                          hover:text-gray-700
                        "
                      >

                        {showPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}

                      </button>

                    </div>

                  </div>


                  {/* ==================================
                      CONFIRM PASSWORD
                  ================================== */}

                  <div>

                    <label className="
                      block
                      mb-2
                      font-medium
                      text-gray-700
                    ">
                      Confirm Password
                    </label>


                    <div className="relative">

                      <FaLock
                        className="
                          absolute
                          left-4
                          top-1/2
                          -translate-y-1/2
                          text-[var(--color-primary)]
                        "
                      />


                      <input
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        name="confirmPassword"
                        value={
                          formData.confirmPassword
                        }
                        onChange={handleChange}
                        placeholder="Confirm new password"
                        autoComplete="new-password"
                        className="
                          w-full
                          pl-11
                          pr-12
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


                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(
                            (prev) => !prev
                          )
                        }
                        className="
                          absolute
                          right-4
                          top-1/2
                          -translate-y-1/2
                          text-gray-500
                          hover:text-gray-700
                        "
                      >

                        {showConfirmPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}

                      </button>

                    </div>

                  </div>


                  {/* ==================================
                      ERROR
                  ================================== */}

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


                  {/* ==================================
                      SUBMIT
                  ================================== */}

                  <button
                    type="submit"
                    disabled={
                      loading || !token
                    }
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
                      "Resetting Password..."
                    ) : (
                      <>
                        Reset Password

                        <FaArrowRight
                          className="
                            group-hover:translate-x-1
                            transition
                          "
                        />
                      </>
                    )}

                  </button>


                  {/* BACK */}

                  <p className="
                    text-center
                    text-gray-600
                  ">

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

              /* ========================================
                 SUCCESS
              ======================================== */

              <div className="
                text-center
                py-6
              ">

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
                    className="
                      text-green-600
                      text-3xl
                    "
                  />

                </div>


                <h2 className="
                  mt-6
                  text-3xl
                  font-bold
                  text-[#5a0d0d]
                ">
                  Password Reset Successfully
                </h2>


                <p className="
                  mt-3
                  text-gray-500
                  leading-7
                ">
                  Your password has been changed
                  successfully.
                </p>


                <button
                  type="button"
                  onClick={() =>
                    navigate("/auth/sign-in")
                  }
                  className="
                    mt-8
                    inline-flex
                    items-center
                    justify-center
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
                  Go to Sign In
                </button>

              </div>

            )}

          </div>

        </div>

      </section>


      <Footer />
    </>
  );
}

export default ResetPassword;