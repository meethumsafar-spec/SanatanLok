import React, {
    useRef,
    useState,
} from "react";

import { useNavigate } from "react-router-dom";
import {
    FaEnvelope,
    FaArrowRight,
} from "react-icons/fa";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

import axios from "../../utils/axios";
import Toast from "../../utils/Toast";

import { useAuth } from "../../context/AuthContext";


const Verify = () => {

    const navigate = useNavigate();

    const {
        user,
        accessToken,
        setAuthValue,
    } = useAuth();


    const [otp, setOtp] = useState([
        "",
        "",
        "",
        "",
        "",
        "",
    ]);

    const [loading, setLoading] = useState(false);

    const [resending, setResending] = useState(false);


    const inputRefs = useRef([]);


    // ==========================================
    // OTP Change
    // ==========================================

    const handleChange = (value, index) => {

        if (!/^\d?$/.test(value)) {
            return;
        }


        const newOtp = [...otp];

        newOtp[index] = value;

        setOtp(newOtp);


        if (
            value &&
            index < 5
        ) {

            inputRefs.current[
                index + 1
            ]?.focus();

        }
    };


    // ==========================================
    // Backspace
    // ==========================================

    const handleKeyDown = (event, index) => {

        if (
            event.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {

            inputRefs.current[
                index - 1
            ]?.focus();

        }
    };


    // ==========================================
    // Paste OTP
    // ==========================================

    const handlePaste = (event) => {

        event.preventDefault();


        const pastedData =
            event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, 6);


        if (!pastedData) {
            return;
        }


        const newOtp = [
            "",
            "",
            "",
            "",
            "",
            "",
        ];


        pastedData
            .split("")
            .forEach((digit, index) => {
                newOtp[index] = digit;
            });


        setOtp(newOtp);


        inputRefs.current[
            Math.min(
                pastedData.length,
                5
            )
        ]?.focus();
    };


    // ==========================================
    // Verify OTP
    // ==========================================

    const handleVerify = async (event) => {

        event.preventDefault();


        const otpValue = otp.join("");


        if (otpValue.length !== 6) {

            Toast.warn(
                "Please enter the 6 digit OTP."
            );

            return;
        }


        try {

            setLoading(true);


            const response = await axios.post(
                "/user/verify",
                {
                    kind: "email",
                    otp: otpValue,
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${accessToken}`,
                    },
                }
            );


            if (!response?.data?.success) {

                Toast.error(
                    response?.data?.message ||
                    "OTP verification failed."
                );

                return;
            }


            // Mark user as verified
            setAuthValue({
                user: {
                    ...user,
                    isVerified: true,
                },
            });


            Toast.success(
                response?.data?.message ||
                "Email verified successfully."
            );

            navigate(user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard");

        } catch (error) {

            Toast.error(
                error?.response?.data?.message ||
                "Invalid or expired OTP."
            );

        } finally {

            setLoading(false);
        }
    };


    // ==========================================
    // Resend OTP
    // ==========================================

    const handleResendOtp = async () => {

        if (resending) {
            return;
        }


        if (!accessToken) {

            Toast.error(
                "Authentication token not found."
            );

            return;
        }


        try {

            setResending(true);


            const response = await axios.put(
                "/user/re-auth",
                {},
                {
                    headers: {
                        Authorization:
                            `Bearer ${accessToken}`,
                    },
                }
            );


            if (!response?.data?.success) {

                Toast.error(
                    response?.data?.message ||
                    "Unable to resend OTP."
                );

                return;
            }


            // Clear existing OTP
            setOtp([
                "",
                "",
                "",
                "",
                "",
                "",
            ]);


            inputRefs.current[0]?.focus();


            Toast.success(
                response?.data?.message ||
                "A new OTP has been sent to your email."
            );


        } catch (error) {

            Toast.error(
                error?.response?.data?.message ||
                "Unable to resend OTP."
            );

        } finally {

            setResending(false);
        }
    };


    return (
        <>
            <Header />

            <section className="min-h-[85vh] flex items-center justify-center bg-[var(--color-blue-bg)] px-4 py-16">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-10">

                    <div className="flex justify-center mb-6">

                        <div className="w-16 h-16 rounded-full bg-[var(--color-primary-3)] flex items-center justify-center">

                            <FaEnvelope
                                className="text-2xl text-[var(--color-primary)]"
                            />

                        </div>

                    </div>


                    <h2 className="text-3xl font-bold text-center text-[#5a0d0d]">
                        Verify Your Email
                    </h2>


                    <p className="text-center text-gray-500 mt-3 leading-6">

                        We have sent a 6-digit verification
                        code to

                        <br />

                        <span className="font-semibold text-gray-700">
                            {user?.email || "your email"}
                        </span>

                    </p>


                    <form
                        onSubmit={handleVerify}
                        className="mt-8"
                    >

                        <div className="flex justify-center gap-2 sm:gap-3">

                            {otp.map((value, index) => (

                                <input
                                    key={index}
                                    ref={(element) => {
                                        inputRefs.current[
                                            index
                                        ] = element;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={value}
                                    disabled={loading}
                                    onChange={(event) =>
                                        handleChange(
                                            event.target.value,
                                            index
                                        )
                                    }
                                    onKeyDown={(event) =>
                                        handleKeyDown(
                                            event,
                                            index
                                        )
                                    }
                                    onPaste={
                                        index === 0
                                            ? handlePaste
                                            : undefined
                                    }
                                    className="w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-6)]"
                                />

                            ))}

                        </div>


                        <button
                            type="submit"
                            disabled={loading || resending}
                            className="group w-full mt-8 py-3 rounded-lg bg-gradient-to-r from-[var(--color-primary-bright)] to-[var(--color-primary-2)] hover:from-[var(--color-primary-dark)] hover:to-[var(--color-primary-2)] text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                        >

                            {loading ? (
                                <>
                                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                    Verifying...
                                </>
                            ) : (
                                <>
                                    Verify Email
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}

                        </button>

                    </form>


                    <p className="text-center text-sm text-gray-500 mt-6">

                        Didn't receive the code?

                        <button
                            type="button"
                            disabled={resending}
                            onClick={handleResendOtp}
                            className="ml-1 text-[var(--color-primary)] font-semibold hover:text-[var(--color-primary-dark)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >

                            {resending
                                ? "Sending..."
                                : "Resend OTP"}

                        </button>

                    </p>

                </div>

            </section>

            <Footer />
        </>
    );
};


export default Verify;