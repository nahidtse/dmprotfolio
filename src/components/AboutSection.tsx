
const skills = [
  { name: "YouTube SEO", percentage: 95 },
  { name: "YouTube Channel Growth", percentage: 90 },
  { name: "Video Optimization", percentage: 92 },
  { name: "Digital Marketing", percentage: 85 },
  { name: "Keyword Research", percentage: 88 },
  { name: "Content Strategy", percentage: 90 },
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-subtitle">GET TO KNOW ME</span>
          <h2>
            About <span>Me & My Skills</span>
          </h2>
          <p>
            Learn more about my experience and expertise.
          </p>
        </div>

        <div className="row g-4 align-items-center">

          {/* About Content */}
          <div className="col-lg-6">
            <div className="about-content">
              <h3>
                I'm Ashraful Alam,
                <span> YouTube SEO & Digital Marketing Expert.</span>
              </h3>

              <p>
                I help content creators and businesses grow their
                YouTube channels through strategic SEO, video
                optimization and organic growth strategies.
              </p>

              <p>
                My goal is to help brands reach the right audience,
                improve channel performance and build a strong
                digital presence through effective marketing.
              </p>

              <div className="about-info">
                <div>
                  <span>01</span>
                  <strong>Creative Strategy</strong>
                </div>

                <div>
                  <span>02</span>
                  <strong>Data-Driven Results</strong>
                </div>

                <div>
                  <span>03</span>
                  <strong>Organic Growth</strong>
                </div>
              </div>

              <a href="#contact" className="about-btn">
                Let's Work Together ↗
              </a>
            </div>
          </div>

          {/* Skills */}
          <div className="col-lg-6">
            <div className="skills-card">
              <div className="skills-header">
                <div>
                  <span>MY EXPERTISE</span>
                  <h3>Professional Skills</h3>
                </div>
                <span className="skills-icon">✦</span>
              </div>

              <div className="skills-list">
                {skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-info">
                      <span>{skill.name}</span>
                      <strong>{skill.percentage}%</strong>
                    </div>

                    <div className="skill-progress">
                      <div
                        className="skill-progress-fill"
                        style={{
                          width: `${skill.percentage}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
