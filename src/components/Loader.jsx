import React from "react";
import { FaOm } from "react-icons/fa";

function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--color-blue-bg)]">

      {/* Background Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-orange-300/20 blur-3xl animate-pulse" />

      <div className="relative flex flex-col items-center">

        {/* Loader Circle */}
        <div className="relative w-24 h-24 flex items-center justify-center">

          {/* Outer spinning ring */}
          <div className="absolute inset-0 rounded-full border-4 border-orange-200" />

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-orange-600 border-r-orange-500 animate-spin" />

          {/* Inner circle */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-3xl shadow-lg shadow-orange-200">
            <FaOm className="animate-pulse" />
          </div>

        </div>

        {/* Brand */}
        <h2 className="mt-6 text-xl font-black text-gray-900 tracking-wide">
          SanatanLok
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Serving Humanity • Preserving Values
        </p>

        {/* Loading Dots */}
        <div className="flex items-center gap-1.5 mt-5">

          <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.3s]" />

          <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.15s]" />

          <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" />

        </div>

      </div>
    </div>
  );
}

export default Loader;