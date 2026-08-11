import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaArrowRight,
} from "react-icons/fa";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Toast from "../../utils/Toast";
import axios from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";


function SignUp() {

    const navigate = useNavigate();
    const { setAuthValue } = useAuth();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cpassword, setcPassword] = useState("");
    const [acceptTerm, setAccepterm] = useState(false);

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);


    // ==========================================
    // Validate Form
    // ==========================================

    const validateForm = () => {

        const newErrors = {};

        const trimmedFirstName = firstName.trim();
        const trimmedLastName = lastName.trim();
        const trimmedEmail = email.trim();


        // First Name
        if (!trimmedFirstName) {
            newErrors.firstName = "First name is required.";
        } else if (trimmedFirstName.length < 2) {
            newErrors.firstName =
                "First name must contain at least 2 characters.";
        }


        // Last Name
        if (!trimmedLastName) {
            newErrors.lastName = "Last name is required.";
        } else if (trimmedLastName.length < 2) {
            newErrors.lastName =
                "Last name must contain at least 2 characters.";
        }


        // Email
        if (!trimmedEmail) {
            newErrors.email = "Email address is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
        ) {
            newErrors.email = "Please enter a valid email address.";
        }


        // Password
        if (!password) {
            newErrors.password = "Password is required.";
        } else if (password.length < 8) {
            newErrors.password =
                "Password must contain at least 8 characters.";
        }


        // Confirm Password
        if (!cpassword) {
            newErrors.cpassword =
                "Please confirm your password.";
        } else if (password !== cpassword) {
            newErrors.cpassword =
                "Passwords do not match.";
        }


        // Terms
        if (!acceptTerm) {
            newErrors.acceptTerm =
                "You must accept the Terms & Conditions.";
        }


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    // ==========================================
    // Sign Up
    // ==========================================

    const handleSignUp = async (e) => {

        e.preventDefault();

        try {

            // Validate
            if (!validateForm()) {
                Toast.warn(
                    "Please correct the highlighted fields."
                );
                return;
            }


            setLoading(true);


            const payload = {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim().toLowerCase(),
                password,
            };


            const response = await axios.post(
                "/user/sign-up",
                payload
            );
            console.log("Auth:", response.data);
            const { success, message, data } = response.data;

            setAuthValue({
                "accessToken": data?.token,
                "user": data?.user
            });

            Toast.success(
                response?.data?.message ||
                "Account created successfully."
            );


            // Optional redirect
            if (data?.user?.isVerified) {
                navigate("/user/dashboard");
            }

            navigate("/auth/verify");

        } catch (error) {

            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to create your account.";

            Toast.error(message);


        } finally {

            setLoading(false);

        }
    };


    // ==========================================
    // Clear individual error
    // ==========================================

    const clearError = (field) => {

        if (errors[field]) {

            setErrors((previous) => ({
                ...previous,
                [field]: "",
            }));

        }
    };


    return (
        <>
            <Header />

            <section className="min-h-[85vh] flex items-center justify-center bg-[var(--color-blue-bg)] px-4 py-16">

                <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl grid lg:grid-cols-2">


                    {/* =====================================
                        LEFT SIDE
                    ====================================== */}

                    <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-[#ff7a00] via-[#ff8f1f] to-[#ffb347] text-white p-12 relative overflow-hidden">

                        <div className="absolute -top-24 -right-20 w-72 h-72 bg-white/10 rounded-full" />

                        <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full" />


                        <div className="relative z-10">

                            <h2 className="text-4xl font-bold mb-4">
                                Join Our Community
                            </h2>


                            <p className="text-white/90 leading-7">

                                Create your account and become a
                                part of the Sanatan family. Access
                                exclusive content, events and much more.

                            </p>


                            <div className="mt-10 w-20 h-1 bg-white rounded-full" />

                        </div>

                    </div>


                    {/* =====================================
                        RIGHT SIDE
                    ====================================== */}

                    <div className="p-8 md:p-12">

                        <div className="max-w-md mx-auto">

                            <h3 className="text-3xl font-bold text-[#5a0d0d]">
                                Create Account
                            </h3>


                            <p className="text-gray-500 mt-2">
                                Fill in your details to get started.
                            </p>


                            <form
                                onSubmit={handleSignUp}
                                className="mt-8 space-y-5"
                            >


                                {/* =====================================
                                    FIRST & LAST NAME
                                ====================================== */}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">


                                    {/* First Name */}

                                    <div>

                                        <label className="block text-sm font-medium mb-2">
                                            First Name
                                        </label>


                                        <div className="relative">

                                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                                            <input
                                                type="text"
                                                placeholder="First Name"
                                                value={firstName}
                                                disabled={loading}
                                                onChange={(e) => {
                                                    setFirstName(
                                                        e.target.value
                                                    );
                                                    clearError("firstName");
                                                }}
                                                className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-6)] ${errors.firstName
                                                        ? "border-red-500"
                                                        : "border-gray-300 focus:border-[var(--color-primary)]"
                                                    }`}
                                            />

                                        </div>


                                        {errors.firstName && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {errors.firstName}
                                            </p>
                                        )}

                                    </div>


                                    {/* Last Name */}

                                    <div>

                                        <label className="block text-sm font-medium mb-2">
                                            Last Name
                                        </label>


                                        <div className="relative">

                                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                                            <input
                                                type="text"
                                                placeholder="Last Name"
                                                value={lastName}
                                                disabled={loading}
                                                onChange={(e) => {
                                                    setLastName(
                                                        e.target.value
                                                    );
                                                    clearError("lastName");
                                                }}
                                                className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-6)] ${errors.lastName
                                                        ? "border-red-500"
                                                        : "border-gray-300 focus:border-[var(--color-primary)]"
                                                    }`}
                                            />

                                        </div>


                                        {errors.lastName && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {errors.lastName}
                                            </p>
                                        )}

                                    </div>

                                </div>


                                {/* =====================================
                                    EMAIL
                                ====================================== */}

                                <div>

                                    <label className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>


                                    <div className="relative">

                                        <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            disabled={loading}
                                            onChange={(e) => {
                                                setEmail(
                                                    e.target.value
                                                );
                                                clearError("email");
                                            }}
                                            className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-6)] ${errors.email
                                                    ? "border-red-500"
                                                    : "border-gray-300 focus:border-[var(--color-primary)]"
                                                }`}
                                        />

                                    </div>


                                    {errors.email && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {errors.email}
                                        </p>
                                    )}

                                </div>


                                {/* =====================================
                                    PASSWORD
                                ====================================== */}

                                <div>

                                    <label className="block text-sm font-medium mb-2">
                                        Password
                                    </label>


                                    <div className="relative">

                                        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                                        <input
                                            type="password"
                                            placeholder="Create Password"
                                            value={password}
                                            disabled={loading}
                                            onChange={(e) => {
                                                setPassword(
                                                    e.target.value
                                                );
                                                clearError("password");
                                            }}
                                            className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-6)] ${errors.password
                                                    ? "border-red-500"
                                                    : "border-gray-300 focus:border-[var(--color-primary)]"
                                                }`}
                                        />

                                    </div>


                                    {errors.password && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {errors.password}
                                        </p>
                                    )}

                                </div>


                                {/* =====================================
                                    CONFIRM PASSWORD
                                ====================================== */}

                                <div>

                                    <label className="block text-sm font-medium mb-2">
                                        Confirm Password
                                    </label>


                                    <div className="relative">

                                        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" />

                                        <input
                                            type="password"
                                            placeholder="Confirm Password"
                                            value={cpassword}
                                            disabled={loading}
                                            onChange={(e) => {
                                                setcPassword(
                                                    e.target.value
                                                );
                                                clearError("cpassword");
                                            }}
                                            className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-6)] ${errors.cpassword
                                                    ? "border-red-500"
                                                    : "border-gray-300 focus:border-[var(--color-primary)]"
                                                }`}
                                        />

                                    </div>


                                    {errors.cpassword && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {errors.cpassword}
                                        </p>
                                    )}

                                </div>


                                {/* =====================================
                                    TERMS
                                ====================================== */}

                                <div>

                                    <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">

                                        <input
                                            type="checkbox"
                                            checked={acceptTerm}
                                            disabled={loading}
                                            onChange={(e) => {
                                                setAccepterm(
                                                    e.target.checked
                                                );
                                                clearError("acceptTerm");
                                            }}
                                            className="accent-[var(--color-primary)] mt-1"
                                        />

                                        <span>

                                            I agree to the{" "}

                                            <Link
                                                to="/terms-and-conditions"
                                                className="text-[var(--color-primary)] font-medium hover:text-[var(--color-primary-dark)]"
                                            >
                                                Terms & Conditions
                                            </Link>

                                        </span>

                                    </label>


                                    {errors.acceptTerm && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {errors.acceptTerm}
                                        </p>
                                    )}

                                </div>


                                {/* =====================================
                                    SUBMIT
                                ====================================== */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`group w-full py-3 rounded-lg bg-gradient-to-r from-[var(--color-primary-bright)] to-[var(--color-primary-2)] text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${loading
                                            ? "opacity-70 cursor-not-allowed"
                                            : "hover:from-[var(--color-primary-dark)] hover:to-[var(--color-primary-2)] hover:shadow-xl"
                                        }`}
                                >

                                    {loading ? (
                                        <>
                                            <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />

                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            Create Account

                                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}

                                </button>


                                {/* =====================================
                                    LOGIN
                                ====================================== */}

                                <p className="text-center text-gray-600">

                                    Already have an account?{" "}

                                    <Link
                                        to="/auth/sign-in"
                                        className="text-[var(--color-primary)] font-semibold hover:text-[var(--color-primary-dark)]"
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