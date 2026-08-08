import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaHome } from "react-icons/fa";

function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-green-50 px-5 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-300/20 blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-green-300/20 blur-[120px]" />

      <div className="relative max-w-3xl w-full bg-white rounded-[32px] shadow-2xl p-10 md:p-16 text-center">

        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
          404
        </h1>

        <div className="w-28 h-1.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-full mx-auto mt-5"></div>

        <h2 className="mt-8 text-4xl font-bold text-[#0c4b2f]">
          Oops! Page Not Found
        </h2>

        <p className="mt-5 text-gray-600 text-lg leading-8 max-w-xl mx-auto">
          The page you're looking for doesn't exist, has been moved,
          or the URL may be incorrect.
        </p>

        {/* Illustration */}
        <div className="mt-12 flex justify-center">
          <img
            src="https://undraw.co/api/illustrations/404.svg"
            alt="404"
            className="w-80 max-w-full"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-semibold hover:from-[var(--color-accent)] hover:to-[var(--color-accent)] transition-all duration-300 shadow-lg"
          >
            <FaHome />
            Back To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          Error Code: <span className="font-semibold">404 - Page Not Found</span>
        </div>
      </div>
    </section>
  );
}

export default NotFound;