
"use client";

import { useState } from "react";

const caseStudies = [
  {
    id: 1,
    category: "YouTube SEO",
    title: "YouTube Channel Growth & Branding",
    description:
      "Improved channel branding, SEO optimization and organic audience growth.",
    image: "/projects/project-1.jpg",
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
    image: "/projects/project-2.jpg",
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
    image: "/projects/project-3.jpg",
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
    image: "/projects/project-4.jpg",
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
    image: "/projects/project-5.jpg",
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
    image: "/projects/project-6.jpg",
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
    image: "/projects/project-7.jpg",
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
    image: "/projects/project-8.jpg",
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
                <div className="case-image">
                  <img
                    src={study.image}
                    alt={study.title}
                  />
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
      </div>
    </section>
  );
}
