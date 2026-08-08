import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FaFilePdf,
  FaDownload,
  FaEye,
  FaCalendarAlt,
} from "react-icons/fa";

function LegalDoc() {
  const documents = [
    {
      id: 1,
      title: "Trust Registration Certificate",
      category: "Registration",
      date: "15 January 2024",
      file: "#",
    },
    {
      id: 2,
      title: "12A Registration Certificate",
      category: "Income Tax",
      date: "20 February 2024",
      file: "#",
    },
    {
      id: 3,
      title: "80G Registration Certificate",
      category: "Income Tax",
      date: "25 February 2024",
      file: "#",
    },
    {
      id: 4,
      title: "PAN Card",
      category: "Identity",
      date: "10 March 2024",
      file: "#",
    },
    {
      id: 5,
      title: "NGO DARPAN Certificate",
      category: "Government",
      date: "18 April 2024",
      file: "#",
    },
    {
      id: 6,
      title: "CSR Registration Certificate",
      category: "CSR",
      date: "02 May 2024",
      file: "#",
    },
    {
      id: 7,
      title: "FCRA Certificate",
      category: "Government",
      date: "15 June 2024",
      file: "#",
    },
    {
      id: 8,
      title: "Society/Trust Deed",
      category: "Legal",
      date: "01 July 2024",
      file: "#",
    },
  ];

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#0c4b2f] to-[#163f73] py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_45%)]" />

        <div className="relative max-w-7xl mx-auto px-5 text-center text-white">
          <span className="inline-block px-5 py-2 rounded-full bg-[var(--color-primary)] font-semibold tracking-wider">
            LEGAL DOCUMENTS
          </span>

            <h1 className="text-5xl font-extrabold mt-6">
            HSF Legal <span className="text-[var(--color-primary-2)]">Documents</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-200 leading-8">
            Transparency is one of our core values. Browse and download our
            registration certificates, statutory approvals, tax exemption
            certificates, and other legal documents.
          </p>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 bg-[var(--color-blue-bg)]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Top */}
                <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] p-8 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <FaFilePdf className="text-red-600 text-5xl" />
                  </div>
                </div>

                {/* Body */}
                <div className="p-7">
                  <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-[var(--color-primary-2)] text-xs font-semibold">
                    {doc.category}
                  </span>

                  <h3 className="text-2xl font-bold text-[#0c4b2f] mt-4 group-hover:text-[var(--color-primary)] transition">
                    {doc.title}
                  </h3>

                  <div className="flex items-center gap-3 mt-5 text-gray-500">
                    <FaCalendarAlt className="text-[var(--color-primary)]" />
                    <span>{doc.date}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-8">
                    <a
                      href={doc.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#0c4b2f] hover:bg-[#093823] text-white py-3 rounded-xl font-semibold transition"
                    >
                      <FaEye />
                      View
                    </a>

                    <a
                      href={doc.file}
                      download
                      className="flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white py-3 rounded-xl font-semibold transition"
                    >
                      <FaDownload />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Notice */}
          <div className="mt-20 bg-white rounded-3xl shadow-lg border-l-8 border-[var(--color-primary)] p-8">
            <h3 className="text-2xl font-bold text-[#0c4b2f] mb-4">
              Transparency & Compliance
            </h3>

            <p className="text-gray-600 leading-8">
              HSF is committed to maintaining complete transparency in its
              operations. All legal registrations, statutory approvals, and
              compliance documents are made available for public reference. If
              you require any additional legal or financial information, please
              contact our administration team.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default LegalDoc;