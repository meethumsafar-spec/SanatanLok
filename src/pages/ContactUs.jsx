import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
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

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ============================================================
  // VALIDATION
  // ============================================================

  const validateForm = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    } else if (!/^[A-Za-zÀ-ÿ\s.'-]+$/.test(formData.name.trim())) {
      newErrors.name = "Please enter a valid name.";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else {
      const cleanPhone = formData.phone.replace(/[\s()-]/g, "");

      if (!/^\+?\d{10,13}$/.test(cleanPhone)) {
        newErrors.phone = "Please enter a valid phone number.";
      }
    }

    // Subject
    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters.";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ============================================================
  // HANDLE CHANGE
  // ============================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error as soon as user starts correcting field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // ============================================================
  // HANDLE BLUR
  // ============================================================

  const handleBlur = (e) => {
    const { name } = e.target;

    const value = formData[name]?.trim();

    if (!value) {
      setErrors((prev) => ({
        ...prev,
        [name]: `${getFieldLabel(name)} is required.`,
      }));
      return;
    }

    // Individual validation
    if (name === "name") {
      if (value.length < 2) {
        setErrors((prev) => ({
          ...prev,
          name: "Name must be at least 2 characters.",
        }));
      } else if (!/^[A-Za-zÀ-ÿ\s.'-]+$/.test(value)) {
        setErrors((prev) => ({
          ...prev,
          name: "Please enter a valid name.",
        }));
      }
    }

    if (name === "email") {
      if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
      ) {
        setErrors((prev) => ({
          ...prev,
          email: "Please enter a valid email address.",
        }));
      }
    }

    if (name === "phone") {
      const cleanPhone = value.replace(/[\s()-]/g, "");

      if (!/^\+?\d{10,13}$/.test(cleanPhone)) {
        setErrors((prev) => ({
          ...prev,
          phone: "Please enter a valid phone number.",
        }));
      }
    }

    if (name === "subject" && value.length < 3) {
      setErrors((prev) => ({
        ...prev,
        subject: "Subject must be at least 3 characters.",
      }));
    }

    if (name === "message" && value.length < 10) {
      setErrors((prev) => ({
        ...prev,
        message: "Message must be at least 10 characters.",
      }));
    }
  };

  const getFieldLabel = (name) => {
    const labels = {
      name: "Name",
      email: "Email address",
      phone: "Phone number",
      subject: "Subject",
      message: "Message",
    };

    return labels[name] || "This field";
  };

  // ============================================================
  // SUBMIT
  // ============================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);

      setErrors({});

      await axios.post("/user/contact-us", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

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

      const serverMessage =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";

      setErrors({
        form: serverMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // INPUT CLASS
  // ============================================================

  const inputClass = (field) => `
    h-12
    w-full
    rounded-lg
    border
    px-4
    text-sm
    text-gray-800
    outline-none
    transition
    placeholder:text-gray-400
    disabled:cursor-not-allowed
    disabled:opacity-60
    ${
      errors[field]
        ? "border-red-400 bg-red-50 focus:border-red-500"
        : "border-gray-200 bg-gray-50 focus:border-[var(--color-primary)] focus:bg-white"
    }
  `;

  return (
    <>
      <Header />

      {/* ==========================================================
          HERO
      ========================================================== */}

      <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/images/contact-hero.jpg')",
          }}
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-[var(--color-nav-dark)]/95
            via-[var(--color-nav-dark)]/80
            to-[var(--color-nav-dark)]/50
          "
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">

            <h1 className="text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
              We'd Love To{" "}
              <span className="text-[var(--color-primary)]">
                Hear From You
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
              Have a question, suggestion, or want to become a
              volunteer? Get in touch with our team and we'll be
              happy to assist you.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-[3px] w-10 rounded-full bg-[var(--color-primary)]" />
              <span className="h-[3px] w-3 rounded-full bg-[var(--color-primary-2)]" />
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================
          CONTACT SECTION
      ========================================================== */}

      <section className="bg-[var(--color-blue-bg)] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 lg:grid-cols-5">

          {/* ======================================================
              LEFT
          ====================================================== */}

          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-7">

              <h2 className="mb-6 text-xl font-bold text-[var(--color-accent)]">
                Contact Information
              </h2>

              <div className="space-y-6">

                {/* ADDRESS */}

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-3)]/50 text-[var(--color-primary)]">
                    <FaMapMarkerAlt className="text-base" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Office Address
                    </h3>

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

                {/* PHONE */}

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-3)]/50 text-[var(--color-primary)]">
                    <FaPhoneAlt className="text-base" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Contact Number
                    </h3>

                    <a
                      href="tel:+919205021002"
                      className="mt-1 flex items-center gap-2 text-sm text-gray-600 transition hover:text-[var(--color-primary)]"
                    >
                      <FaPhoneAlt className="text-xs" />
                      +91 92050 21002
                    </a>
                    <a
                      href="tel:+918755951520"
                      className="mt-1 flex items-center gap-2 text-sm text-gray-600 transition hover:text-[var(--color-primary)]"
                    >
                      <FaPhoneAlt className="text-xs" />
                      +91 87559 51520
                    </a>
                  </div>
                </div>

                {/* EMAILS */}

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-3)]/50 text-[var(--color-primary)]">
                    <FaEnvelope className="text-base" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Email
                    </h3>

                    <div className="mt-1 space-y-1 text-sm">
                      <a
                        href="mailto:donate@sanatanlokkalyanfoundation.org"
                        className="block break-all text-gray-600 transition hover:text-[var(--color-primary)]"
                      >
                        donate@sanatanlokkalyanfoundation.org
                      </a>

                      <a
                        href="mailto:support@sanatanlokkalyanfoundation.org"
                        className="block break-all text-gray-600 transition hover:text-[var(--color-primary)]"
                      >
                        support@sanatanlokkalyanfoundation.org
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ======================================================
              RIGHT FORM
          ====================================================== */}

          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-7">

              {!submitted ? (
                <>
                  <h2 className="mb-6 text-xl font-bold text-[var(--color-accent)]">
                    Send Us A Message
                  </h2>

                  {/* FORM ERROR */}

                  {errors.form && (
                    <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {errors.form}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >

                    {/* NAME + EMAIL */}

                    <div className="grid gap-4 md:grid-cols-2">

                      <div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Full Name"
                          disabled={loading}
                          className={inputClass("name")}
                        />

                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-red-500">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Email Address"
                          disabled={loading}
                          className={inputClass("email")}
                        />

                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-red-500">
                            {errors.email}
                          </p>
                        )}
                      </div>

                    </div>

                    {/* PHONE + SUBJECT */}

                    <div className="grid gap-4 md:grid-cols-2">

                      <div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Phone Number"
                          disabled={loading}
                          className={inputClass("phone")}
                        />

                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-red-500">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Subject"
                          disabled={loading}
                          className={inputClass("subject")}
                        />

                        {errors.subject && (
                          <p className="mt-1.5 text-xs font-medium text-red-500">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                    </div>

                    {/* MESSAGE */}

                    <div>
                      <textarea
                        rows="4"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Write your message..."
                        disabled={loading}
                        className={`
                          min-h-[120px]
                          w-full
                          resize-none
                          rounded-lg
                          border
                          px-4
                          py-3
                          text-sm
                          leading-6
                          text-gray-800
                          outline-none
                          transition
                          placeholder:text-gray-400
                          disabled:cursor-not-allowed
                          disabled:opacity-60
                          ${
                            errors.message
                              ? "border-red-400 bg-red-50 focus:border-red-500"
                              : "border-gray-200 bg-gray-50 focus:border-[var(--color-primary)] focus:bg-white"
                          }
                        `}
                      />

                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-red-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* SUBMIT */}

                    <button
                      type="submit"
                      disabled={loading}
                      className="
                        flex
                        h-12
                        w-full
                        items-center
                        justify-center
                        gap-3
                        rounded-lg
                        bg-gradient-to-r
                        from-[var(--color-primary)]
                        to-[var(--color-primary-dark)]
                        px-6
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:from-[var(--color-accent)]
                        hover:to-[var(--color-accent)]
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        sm:w-auto
                      "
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

                /* ==================================================
                    SUCCESS
                ================================================== */

                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-8 w-8 text-[var(--color-accent)]"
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

                  <h2 className="mb-3 text-2xl font-bold text-[var(--color-accent)]">
                    Thank You!
                  </h2>

                  <p className="max-w-md text-sm leading-6 text-gray-600">
                    Your message has been sent successfully.
                    Our team will get back to you as soon as
                    possible.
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

      {/* ==========================================================
          GOOGLE MAP
      ========================================================== */}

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
