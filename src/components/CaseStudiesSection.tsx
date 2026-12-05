/* eslint-disable @next/next/no-img-element */

"use client";

import { useState } from "react";

type CaseStudy = {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  results: {
    value: string;
    label: string;
  }[];
};

const caseStudies = [
  {
    id: 1,
    category: "YouTube SEO",
    title: "YouTube Channel Growth & Branding",
    description:
      "Improved channel branding, SEO optimization and organic audience growth.",
    image: "/proven/case1.jpg",
    results: [
      { value: "+45%", label: "Views" },
      { value: "+32%", label: "CTR" },
      { value: "2.5K+", label: "Subscribers" },
    ],
  },
  {
    id: 2,
    category: "YouTube SEO",
    title: "YouTube Channel Optimization",
    description:
      "Created a complete optimization strategy to improve search visibility.",
    image: "/proven/case2.png",
    results: [
      { value: "+60%", label: "Views" },
      { value: "+25%", label: "CTR" },
      { value: "3K+", label: "Reach" },
    ],
  },
  {
    id: 3,
    category: "Video SEO",
    title: "YouTube Video SEO",
    description:
      "Improved video rankings through keyword research and SEO techniques.",
    image: "/proven/case3.png",
    results: [
      { value: "+80%", label: "Views" },
      { value: "+35%", label: "CTR" },
      { value: "10K+", label: "Impressions" },
    ],
  },
  {
    id: 4,
    category: "Channel Growth",
    title: "Channel SEO Optimization",
    description:
      "Optimized channel content and metadata for better organic performance.",
    image: "/proven/case4.png",
    results: [
      { value: "+55%", label: "Views" },
      { value: "+40%", label: "CTR" },
      { value: "5K+", label: "Subscribers" },
    ],
  },
  {
    id: 5,
    category: "Promotion",
    title: "Video Promotion Campaign",
    description:
      "Executed a targeted promotion strategy to increase video visibility.",
    image: "/proven/case5.png",
    results: [
      { value: "+70%", label: "Views" },
      { value: "+28%", label: "Engagement" },
      { value: "4K+", label: "Reach" },
    ],
  },
  {
    id: 6,
    category: "Video SEO",
    title: "YouTube Content Promotion",
    description:
      "Improved video discoverability through content and SEO optimization.",
    image: "/proven/case6.png",
    results: [
      { value: "+65%", label: "Views" },
      { value: "+30%", label: "CTR" },
      { value: "8K+", label: "Impressions" },
    ],
  },
  {
    id: 7,
    category: "Channel Growth",
    title: "Search Visibility Recovery",
    description:
      "Improved channel search visibility with a strategic optimization plan.",
    image: "/proven/case4.png",
    results: [
      { value: "+75%", label: "Views" },
      { value: "+42%", label: "CTR" },
      { value: "2.7K+", label: "Reach" },
    ],
  },
  {
    id: 8,
    category: "Promotion",
    title: "Organic Channel Growth",
    description:
      "Used organic growth techniques to improve channel performance.",
    image: "/proven/case6.png",
    results: [
      { value: "+90%", label: "Views" },
      { value: "+38%", label: "CTR" },
      { value: "3.2K+", label: "Subscribers" },
    ],
  },
];

const categories = [
  "All",
  "YouTube SEO",
  "Video SEO",
  "Channel Growth",
  "Promotion",
];

export default function CaseStudiesSection() {

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter(
          (study) => study.category === activeCategory
        );

  return (
    <section className="case-studies-section" id="case-studies">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-subtitle">
            PROVEN RESULTS
          </span>

          <h2>
            My Proven <span>Case Studies</span>
          </h2>

          <p>
            A comprehensive look at channels, campaigns and
            strategies where I delivered real organic growth.
          </p>
        </div>

        {/* Category Filters */}
        <div className="case-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "case-filter active"
                  : "case-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="row g-3">

          {filteredStudies.map((study) => (
            <div className="col-lg-4 col-md-6" key={study.id}>
              <div className="case-card">

                {/* Project Image */}
                <div
                    className="case-image"
                    onClick={() => setSelectedStudy(study)}
                    style={{ cursor: "pointer" }}
                  >
                    <img src={study.image} alt={study.title} />
                </div>

                {/* Project Content */}
                <div className="case-content">

                  <span className="case-category">
                    {study.category}
                  </span>

                  <h3>{study.title}</h3>

                  <p>{study.description}</p>

                  {/* Results */}
                  <div className="case-results">
                    {study.results.map((result) => (
                      <div
                        className="case-result-item"
                        key={result.label}
                      >
                        <strong>{result.value}</strong>
                        <span>{result.label}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>


        {/* Case Study Modal */}
        {selectedStudy && (
          <div
            className="case-modal-overlay"
            onClick={() => setSelectedStudy(null)}
          >
            <div
              className="case-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="case-modal-close"
                onClick={() => setSelectedStudy(null)}
              >
                &times;
              </button>

              {/* Left Image */}
              <div className="case-modal-image">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                />
              </div>

              {/* Right Content */}
              <div className="case-modal-content">

                <span className="case-category">
                  {selectedStudy.category}
                </span>

                <h2>{selectedStudy.title}</h2>

                <p>{selectedStudy.description}</p>

                <h4>Project Results</h4>

                <div className="case-results">
                  {selectedStudy.results.map((result) => (
                    <div
                      className="case-result-item"
                      key={result.label}
                    >
                      <strong>{result.value}</strong>
                      <span>{result.label}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
