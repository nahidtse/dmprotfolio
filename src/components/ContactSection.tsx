/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState, type FormEvent } from "react";

// Contact Information
const CONTACT_EMAIL = "expertashrafulislam@gmail.com";

const WHATSAPP_NUMBER = "8801766932134";

const PHONE_NUMBER = "+8801766932134";

const WHATSAPP_MESSAGE = "Hello, I am interested in your services.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;


export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recipient = CONTACT_EMAIL;

    const mailtoLink =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(formData.subject)}` +
      `&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-subtitle">
            GET IN TOUCH
          </span>

          <h2>
            Let's Discuss Your <span>Channel Growth</span>
          </h2>

          <p>
            Have a channel or business to grow?
            Send me a message and let's work together.
          </p>
        </div>

        <div className="row g-4">

          {/* Left Contact Information */}
          <div className="col-lg-4">
            <div className="contact-info-card">

              <h3>Freelancer Contact Info</h3>

              <p className="contact-intro">
                Feel free to reach out to me for professional
                YouTube SEO, digital marketing and channel
                growth services.
              </p>

              <div className="contact-info-item">
                <span className="contact-icon">✉</span>
                <div>
                  <small>Email Address</small>
                    <a href={`mailto:${CONTACT_EMAIL}`}> {CONTACT_EMAIL} </a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">☎</span>
                <div>
                  <small>Phone Number</small>
                    <a href={`tel:${PHONE_NUMBER}`}>
                      {PHONE_NUMBER}
                    </a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">⌖</span>
                <div>
                  <small>Location</small>
                  <span>Bangladesh</span>
                </div>
              </div>

              <div className="contact-divider"></div>

              <p className="social-heading">
                Follow Me
              </p>

              <div className="contact-socials">
                <a href="https://www.facebook.com/profile.php?id=100081309072603" aria-label="Facebook">f</a>
                <a href="https://www.instagram.com/expertashrafuldm/" aria-label="Instagram">◎</a>
                <a href="https://x.com/dmashrafulalam" aria-label="X">𝕏</a>
                <a href="https://www.linkedin.com/in/ashraful-alam-52909223b/" aria-label="LinkedIn">in</a>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                Chat on WhatsApp ↗
              </a>

            </div>
          </div>

          {/* Right Contact Form */}
          <div className="col-lg-8">
            <div className="contact-form-card">

              <h3>
                <span className="form-heading-icon">✉</span>
                Send Me an Inquiry
              </h3>

              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label htmlFor="contact-name">
                      YOUR NAME
                    </label>

                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email">
                      YOUR EMAIL
                    </label>

                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-subject">
                      SUBJECT
                    </label>

                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      placeholder="What do you need help with?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message">
                      YOUR MESSAGE
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="contact-submit-btn"
                    >
                      Send Inquiry ↗
                    </button>
                  </div>

                </div>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
