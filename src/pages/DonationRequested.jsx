import React from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaHeart,
  FaHandsHelping,
  FaArrowRight,
  FaHome,
} from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";

const DonationRequested = () => {
  return (
    <>
      <Header />

      <main className="min-h-[calc(100vh-160px)] bg-[var(--color-background)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center">

          <div className="w-full text-center">

            {/* Success Icon */}
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg">
                <FaCheckCircle className="text-4xl" />
              </div>
            </div>

            {/* Small Heading */}
            <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[var(--color-gold)] sm:text-sm">
              Donation Request Received
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              Thank You for Your Support!
            </h1>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
              Your donation request has been successfully received.
              We truly appreciate your willingness to support our mission.
            </p>

            {/* Contact Message */}
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">

              <div className="flex flex-col items-center">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-[var(--color-primary)]">
                  <FaHandsHelping className="text-xl" />
                </div>

                <h2 className="text-xl font-bold text-[var(--color-text)]">
                  What Happens Next?
                </h2>

                <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)] sm:text-base">
                  Our team has received your request and will contact you
                  as soon as possible to assist you with the donation process.
                </p>

                <p className="mt-3 text-sm font-semibold leading-6 text-[var(--color-primary)] sm:text-base">
                  Please keep your phone and email available so that we can
                  reach you.
                </p>

              </div>

            </div>

            {/* Heart Message */}
            <div className="mt-8 flex items-center justify-center gap-3 text-[var(--color-primary)]">
              <FaHeart className="text-sm" />

              <p className="text-sm font-medium sm:text-base">
                Your generosity can help us make a meaningful difference.
              </p>

              <FaHeart className="text-sm" />
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* Home */}
              <Link
                to="/"
                className="
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[var(--color-primary)]
                  px-7
                  py-3.5
                  text-sm
                  font-bold
                  text-white
                  shadow-md
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-lg
                  sm:w-auto
                "
              >
                <FaHome className="text-xs" />
                Back to Home
              </Link>

              {/* Campaigns */}
              <Link
                to="/campaigns"
                className="
                  group
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-[var(--color-primary)]
                  bg-white
                  px-7
                  py-3.5
                  text-sm
                  font-bold
                  text-[var(--color-primary)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[var(--color-primary)]
                  hover:text-white
                  sm:w-auto
                "
              >
                Explore Our Campaigns

                <FaArrowRight
                  className="
                    text-xs
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </Link>

            </div>

            {/* Footer Note */}
            <p className="mx-auto mt-8 max-w-xl text-xs leading-5 text-[var(--color-text-muted)]">
              Thank you for choosing to support Sanatanlok Kalyan Foundation.
              Our team will get in touch with you shortly.
            </p>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default DonationRequested;