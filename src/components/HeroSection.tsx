/* eslint-disable @next/next/no-img-element */

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 hero-content">

            <span className="hero-badge"> ✦ AVAILABLE FOR FREELANCE PROJECTS </span>

            <h1>
              Grow Your
              <span className="highlight-text"> YouTube </span>
              Channel
              <span className="highlight-text"> Fast </span>
              &amp; Organically!
            </h1>

            <p className="hero-description">
              Grow your YouTube channel with strategic SEO,
              organic optimization and consistent growth.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="hero-btn">
                Hire Me Today <span>↗</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="hero-socials">
              <a href="https://www.facebook.com/profile.php?id=100081309072603" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/expertashrafuldm/" aria-label="Instagram">◎</a>
              <a href="https://x.com/dmashrafulalam" aria-label="X">𝕏</a>
              <a href="https://www.linkedin.com/in/ashraful-alam-52909223b/" aria-label="LinkedIn">in</a>
            </div>

            {/* Statistics */}
            <div className="hero-stats">
              <div className="stat-card">
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>

              <div className="stat-card">
                <h3>150+</h3>
                <p>Projects Completed</p>
              </div>

              <div className="stat-card">
                <h3>100+</h3>
                <p>Happy Clients</p>
              </div>
            </div>

          </div>

          {/* Right Dashboard */}
          <div className="col-lg-6">
            <div className="hero-dashboard">

              <div className="dashboard-top">
                <span>✦ YOUR CHANNEL OVERVIEW</span>
                <span className="live-badge">LIVE</span>
              </div>

              <div className="analytics-card">
                <p>Channel Performance</p>
                <h3>Average CTR Improvement</h3>

                <div className="analytics-value">
                  <strong>18.4%</strong>
                  <span>↑ +12.5% this month</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>

                <div className="analytics-footer">
                  <span>Channel Growth</span>
                  <span>+18.4%</span>
                </div>
              </div>

              <div className="growth-notification">
                <span className="notification-icon">↗</span>
                <div>
                  <strong>4.5K+</strong>
                  <p>New Subscribers</p>
                </div>
              </div>

              <div className="dashboard-user">
                <img src="/profile/profile1.png" alt="Ashraful Alam" className="brand-avatar" />
                
                <div>
                  <strong>Ashraful Alam</strong>
                  <p>YouTube Growth &amp; Digital Marketing Expert</p>
                </div>
                <span className="verified">✓</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
