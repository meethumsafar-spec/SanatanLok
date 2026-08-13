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
  FaTelegramPlane,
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

      // Show thank-you message for 5 seconds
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

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#0c4b2f] to-[#163f73] py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_45%)]"></div>

        <div className="relative max-w-7xl mx-auto px-5 text-center text-white">
          <span className="inline-block px-5 py-2 rounded-full bg-[var(--color-primary)] font-semibold tracking-wider">
            CONTACT US
          </span>

          <h1 className="text-5xl font-extrabold mt-6">
            We'd Love To <span className="text-[var(--color-primary-2)]">Hear From You</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-200 leading-8">
            Have a question, suggestion, or want to become a volunteer? Get in
            touch with us and our team will be happy to assist you.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-[var(--color-blue-bg)]">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-5 gap-10">

          {/* Left */}
          <div className="lg:col-span-2 space-y-6">

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#0c4b2f] mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-orange-100 text-[var(--color-primary)] flex items-center justify-center text-xl">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">Office Address</h3>
                    <p className="text-gray-600 mt-1 leading-7">
                      Sanatanlok Kalyan Foundation
                      <br />
                      New Delhi, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-orange-100 text-[var(--color-primary)] flex items-center justify-center text-xl">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">Phone</h3>
                    <p className="text-gray-600 mt-1">
                      +91 98117 43212
                    </p>
                    <p className="text-gray-600">
                      +91 95558 93777
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-orange-100 text-[var(--color-primary)] flex items-center justify-center text-xl">
                    <FaEnvelope />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-gray-600 mt-1">
                      info@sanatanlok.org
                    </p>
                    <p className="text-gray-600">
                      support@sanatanlok.org
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-orange-100 text-[var(--color-primary)] flex items-center justify-center text-xl">
                    <FaClock />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">Working Hours</h3>
                    <p className="text-gray-600 mt-1">
                      Monday - Saturday
                    </p>
                    <p className="text-gray-600">
                      09:00 AM - 06:00 PM
                    </p>
                  </div>
                </div>

              </div>

              {/* Social */}
              <div className="mt-10">
                <h3 className="font-bold text-xl text-[#0c4b2f] mb-5">
                  Follow Us
                </h3>

                <div className="flex gap-4">
                  {[FaFacebookF, BsTwitterX, FaInstagram, FaYoutube, FaTelegramPlane].map(
                    (Icon, index) => (
                      <div
                        key={index}
                        className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-accent)] cursor-pointer transition"
                      >
                        <Icon />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-lg p-8">

              {!submitted ? (
                <>
                  <h2 className="text-3xl font-bold text-[#0c4b2f] mb-8">
                    Send Us A Message
                  </h2>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    <div className="grid md:grid-cols-2 gap-6">

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        disabled={loading}
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-[var(--color-primary)] disabled:bg-gray-100"
                      />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        disabled={loading}
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-[var(--color-primary)] disabled:bg-gray-100"
                      />

                    </div>


                    <div className="grid md:grid-cols-2 gap-6">

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        disabled={loading}
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-[var(--color-primary)] disabled:bg-gray-100"
                      />

                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        required
                        disabled={loading}
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-[var(--color-primary)] disabled:bg-gray-100"
                      />

                    </div>


                    <textarea
                      rows="7"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      required
                      disabled={loading}
                      className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-[var(--color-primary)] resize-none disabled:bg-gray-100"
                    />


                    <button
                      type="submit"
                      disabled={loading}
                      className="
                  bg-gradient-to-r
                  from-[var(--color-primary)]
                  to-[var(--color-primary-dark)]
                  hover:from-[var(--color-accent)]
                  hover:to-[var(--color-accent)]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  text-white
                  px-10
                  py-4
                  rounded-xl
                  font-semibold
                  transition
                  flex
                  items-center
                  justify-center
                  gap-3
                "
                    >

                      {loading ? (
                        <>
                          <span
                            className="
                        w-5
                        h-5
                        border-2
                        border-white
                        border-t-transparent
                        rounded-full
                        animate-spin
                      "
                          />

                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}

                    </button>

                  </form>
                </>
              ) : (

                // ==========================================
                // THANK YOU MESSAGE
                // ==========================================

                <div className="min-h-[500px] flex flex-col items-center justify-center text-center">

                  <div className="
              w-20
              h-20
              rounded-full
              bg-green-100
              flex
              items-center
              justify-center
              mb-6
            ">
                    <svg
                      className="w-10 h-10 text-[#0c4b2f]"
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


                  <h2 className="
              text-3xl
              font-bold
              text-[#0c4b2f]
              mb-4
            ">
                    Thank You!
                  </h2>


                  <p className="
              text-gray-600
              text-lg
              max-w-md
              leading-relaxed
            ">
                    Your message has been sent successfully.
                    Our team will get back to you as soon as possible.
                  </p>


                  <p className="
              text-gray-400
              text-sm
              mt-5
            ">
                    We appreciate you reaching out to us.
                  </p>

                </div>

              )}
            </div>
          </div>

        </div>
      </section>

      {/* Google Map */}
      <section className="pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-5">
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.48173330582!2d77.068899!3d28.527582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d3f5c52b65d%3A0x8b9d9f4c7c2f1f6d!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              className="w-full h-[500px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ContactUs;