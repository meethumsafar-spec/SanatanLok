import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import axios from "../utils/axios";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("/user/contact-us", formData);

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Contact form error:", error);

      alert(
        error?.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/images/contact-hero.jpg')",
          }}
        />

        {/* Clean Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/50" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">

            {/* Small Accent */}
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[var(--color-primary)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary-2)]">
                Contact Us
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
              We'd Love To{" "}
              <span className="text-[var(--color-primary)]">
                Hear From You
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
              Have a question, suggestion, or want to become a volunteer?
              Get in touch with our team and we'll be happy to assist you.
            </p>

            {/* Bottom Accent */}
            <div className="mt-5 flex items-center gap-2">
              <span className="h-[3px] w-10 rounded-full bg-[var(--color-primary)]" />
              <span className="h-[3px] w-3 rounded-full bg-[var(--color-primary-2)]" />
            </div>

          </div>
        </div>
      </section>


      {/* ================= CONTACT SECTION ================= */}
      <section className="bg-[var(--color-blue-bg)] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 lg:grid-cols-5">

          {/* ================= LEFT ================= */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-7">
              <h2 className="mb-6 text-xl font-bold text-[#0c4b2f]">
                Contact Information
              </h2>

              <div className="space-y-6">

                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[var(--color-primary)]">
                    <FaMapMarkerAlt className="text-base" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold">Office Address</h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      05th-OC526, Plot No. GH-1,
                      <br />
                      Gaur City Center, Sector-4,
                      <br />
                      Gautam Buddha Nagar,
                      <br />
                      Uttar Pradesh, India - 201318
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[var(--color-primary)]">
                    <FaPhoneAlt className="text-base" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold">Phone</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      +91 97177 10065
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[var(--color-primary)]">
                    <FaEnvelope className="text-base" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold">Email</h3>
                    <p className="mt-1 break-all text-sm text-gray-600">
                      help@sanatanlokkalyanfoundation.org
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[var(--color-primary)]">
                    <FaClock className="text-base" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold">Working Hours</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      Monday - Saturday
                    </p>
                    <p className="text-sm text-gray-600">
                      09:00 AM - 06:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-7">

              {!submitted ? (
                <>
                  <h2 className="mb-6 text-xl font-bold text-[#0c4b2f]">
                    Send Us A Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Name + Email */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        disabled={loading}
                        className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                      />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        disabled={loading}
                        className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {/* Phone + Subject */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        disabled={loading}
                        className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                      />

                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        required
                        disabled={loading}
                        className="h-12 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {/* Message */}
                    <textarea
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      required
                      disabled={loading}
                      className="min-h-[130px] w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    />

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] px-6 text-sm font-semibold text-white transition hover:from-[var(--color-accent)] hover:to-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                /* ================= THANK YOU ================= */
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-8 w-8 text-[#0c4b2f]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>

                  <h2 className="mb-3 text-2xl font-bold text-[#0c4b2f]">
                    Thank You!
                  </h2>

                  <p className="max-w-md text-sm leading-6 text-gray-600">
                    Your message has been sent successfully. Our team will get
                    back to you as soon as possible.
                  </p>

                  <p className="mt-4 text-xs text-gray-400">
                    We appreciate you reaching out to us.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GOOGLE MAP ================= */}
      <section className="bg-gray-50 pb-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.48173330582!2d77.068899!3d28.527582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d3f5c52b65d%3A0x8b9d9f4c7c2f1f6d!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              className="h-[400px] w-full sm:h-[450px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ContactUs;