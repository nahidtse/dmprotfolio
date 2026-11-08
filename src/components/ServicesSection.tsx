
const services = [
  {
    icon: "▣",
    title: "YouTube Channel Growth",
    description:
      "Professional channel setup, branding and optimization for sustainable organic growth.",
  },
  {
    icon: "f",
    title: "Facebook & Instagram Ads",
    description:
      "Audience-focused ad campaigns designed for maximum reach, engagement and conversions.",
  },
  {
    icon: "⌕",
    title: "YouTube Video & Channel SEO",
    description:
      "Strategic keyword research and SEO optimization to improve YouTube search rankings.",
  },
  {
    icon: "◈",
    title: "YouTube Video Promotion",
    description:
      "Strategic video promotion to increase visibility, views and audience engagement.",
  },
  {
    icon: "▣",
    title: "YouTube Ads",
    description:
      "Professional YouTube advertising campaigns to increase video views and brand awareness.",
  },
  {
    icon: "⌘",
    title: "Social Media Marketing",
    description:
      "Build brand awareness and grow your audience across different social media platforms.",
  },
  {
    icon: "✎",
    title: "Content Strategy",
    description:
      "Creative planning and content strategies to attract and retain the right audience.",
  },
  {
    icon: "↗",
    title: "YouTube Monetization",
    description:
      "Channel optimization and guidance to help creators achieve YouTube monetization goals.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-subtitle">
            EXPLORE MY SERVICES
          </span>

          <h2>
            Our Full Suite of <span>Services</span>
          </h2>

          <p>
            Tailored digital marketing solutions to grow your
            brand, increase engagement, and achieve success.
          </p>
        </div>

        {/* Services Grid */}
        <div className="row g-3">

          {services.map((service, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="service-card">

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Learn More <span>→</span>
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
