
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";

// Certification Type
interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

const certifications: Certification[] = [
  {
    id: 1,
    title: "Influencer Marketing Campaign Certification",
    issuer: "Google Digital Garage",
    date: "2025",
    image: "/certifications/certification-1.PNG",
  },
  {
    id: 2,
    title: "Social Media Marketing Crash Course",
    issuer: "Digital Marketing Academy",
    date: "2025",
    image: "/certifications/certification-2.PNG",
  },
  {
    id: 3,
    title: "Local SEO Essentials with Semrush Certification",
    issuer: "Meta Blueprint",
    date: "2024",
    image: "/certifications/certification-3.PNG",
  },
  {
    id: 4,
    title: "Google Ads Search Certification",
    issuer: "Meta Blueprint",
    date: "2024",
    image: "/certifications/certification-4.PNG",
  },
  {
    id: 5,
    title: "Off page SEO and Ai Search Engine Optimization",
    issuer: "Google",
    date: "2024",
    image: "/certifications/certification-5.PNG",
  },
  {
    id: 6,
    title: "Keward Research and Competitor Analysis",
    issuer: "Online Learning Platform",
    date: "2025",
    image: "/certifications/certification-6.PNG",
  },
  {
    id: 7,
    title: "On-page SEO and AI Search Engine Optimization",
    issuer: "Professional Training Institute",
    date: "2025",
    image: "/certifications/certification-7.PNG",
  },
  {
    id: 8,
    title: "Google Ads Display Certification",
    issuer: "Digital Marketing Academy",
    date: "2025",
    image: "/certifications/certification-8.PNG",
  },
];

export default function CertificationsSection() {
  // Properly define useState type
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null);

  // ESC key modal close functionality
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <section
      className="certifications-section"
      id="certifications"
    >
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-subtitle">
            MY CERTIFICATIONS
          </span>

          <h2>
            My Professional <span>Certifications</span>
          </h2>

          <p>
            Industry-recognized credentials verifying my
            knowledge of digital marketing, SEO and optimization.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="row g-3">

          {certifications.map((certificate) => (
            <div className="col-lg-6 col-md-6" key={certificate.id}>

              <div
                className="certificate-card"
                onClick={() => setSelectedCertificate(certificate)}
                role="button"
                tabIndex={0}
                aria-label={`View ${certificate.title}`}
                onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCertificate(certificate);
                  }
                }}
              >

                {/* Certificate Image */}
                <div className="certificate-image">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                  />
                </div>

                {/* Certificate Details */}
                <div className="certificate-info">

                  <span className="certificate-verified">
                    ✓ VERIFIED CREDENTIAL
                  </span>

                  <h3>{certificate.title}</h3>

                  <p>{certificate.issuer}</p>

                  <span className="certificate-date">
                    Issued: {certificate.date}
                  </span>

                </div>

                <span className="certificate-number">
                  {String(certificate.id).padStart(2, "0")}
                </span>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Certificate Details Modal */}
      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
        >

          <div
            className="certificate-modal-content"
            onClick={(e: React.MouseEvent<HTMLDivElement>) =>
              e.stopPropagation()
            }
          >

            {/* Close Button */}
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close modal"
            >
              &times;
            </button>

            {/* Left: Certificate Image */}
            <div className="certificate-modal-image">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
              />
            </div>

            {/* Right: Certificate Information */}
            <div className="certificate-modal-info">

              <span className="certificate-modal-badge">
                ✓ VERIFIED CREDENTIAL
              </span>

              <h2>
                {selectedCertificate.title}
              </h2>

              <p className="certificate-modal-description">
                Professional certification focused on{" "}
                {selectedCertificate.title.toLowerCase()} and
                practical industry knowledge.
              </p>

              <div className="certificate-modal-meta">

                <div className="certificate-meta-item">
                  <span>ISSUED BY</span>
                  <strong>{selectedCertificate.issuer}</strong>
                </div>

                <div className="certificate-meta-item">
                  <span>ISSUE DATE</span>
                  <strong>{selectedCertificate.date}</strong>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
