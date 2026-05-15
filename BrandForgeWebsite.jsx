// src/components/BrandForgeWebsite.jsx

import React, { useState } from "react";
import "./BrandForgeWebsite.css";
import { motion } from "framer-motion";
import logo from "../assets/logo.jpeg";


// IMPORT PROJECT IMAGE
import projectBanner from "../assets/gopal-krishna-banner.png";

function BrandForgeWebsite() {
  const [chatOpen, setChatOpen] = useState(false);

  const services = [
    {
      title: "SEO Optimization",
      desc: "Boost your website rankings and grow organic traffic.",
      icon: "📈",
    },
    {
      title: "Social Media Marketing",
      desc: "Grow your business on Instagram, Facebook & LinkedIn.",
      icon: "📱",
    },
    {
      title: "WhatsApp Automation",
      desc: "Automate customer support and lead generation.",
      icon: "💬",
    },
    {
      title: "Website Development",
      desc: "Modern websites designed for business growth.",
      icon: "💻",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const service = e.target.service.value;
    const message = e.target.message.value;
    const number = e.target.number.value;

    const whatsappMessage = `Hello BrandForge,

Name: ${name}
Service: ${service}
Message: ${message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    window.open(
      `https://wa.me/${number}?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <div className="website">

      {/* Navbar */}
      <nav className="navbar">
        <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  className="logo-container"
>
  <div className="logo-circle">
    <img
      src={logo}
      alt="BrandForge Logo"
      className="logo-img"
    />
  </div>

  <div className="brand-name">
    <span className="brand-white">Brand</span>
    <span className="brand-orange">Forge</span>
  </div>
</motion.div>

        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="nav-btn">Get Started</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="subtitle">DIGITAL MARKETING AGENCY</p>

          <h1>
            Build Powerful <span>Digital Brands</span>
          </h1>

          <p className="description">
            BrandForge helps businesses grow with Website Development,
            WhatsApp Automation, SEO, and Social Media Marketing.
          </p>

          <button className="hero-btn">Start Your Project</button>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
            alt="Marketing"
          />
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <h2>Our Services</h2>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
        <h2>Our Projects</h2>

        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* PROJECT IMAGE */}
          <img
            src={projectBanner}
            alt="Gopal Krishna Fab & Engg"
          />

          <div className="project-content">
            <h3>Gopal Krishna Fab & Engg</h3>

            <p>
              Industrial fabrication and engineering solutions with
              Website Development, SEO Optimization,
              Social Media Management, and WhatsApp Automation.
            </p>

            <a
              href="https://gopalkrishnaengg.com"
              target="_blank"
              rel="noreferrer"
            >
              Live Preview
            </a>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Ready To Grow Your Business?</h2>

        <p>
          Contact BrandForge today and build your digital presence.
        </p>

        <div className="contact-info">
          <p>📞 +91 7678186377</p>
          <p>📞 +91 8750500178</p>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            required
          />

          <select name="service" required>
            <option value="">Select Service</option>

            <option value="Website Development">
              Website Development
            </option>

            <option value="SEO Optimization">
              SEO Optimization
            </option>

            <option value="WhatsApp Automation">
              WhatsApp Automation
            </option>

            <option value="Social Media Marketing">
              Social Media Marketing
            </option>
          </select>

          <textarea
            name="message"
            rows="5"
            placeholder="Tell us about your project"
            required
          ></textarea>

          <select name="number" required>
            <option value="">Choose WhatsApp Number</option>

            <option value="917678186377">
              +91 7678186377
            </option>

            <option value="918750500178">
              +91 8750500178
            </option>
          </select>

          <button type="submit">
            Send Enquiry on WhatsApp
          </button>
        </form>
      </section>

      {/* Floating Chat Button */}
      <div
        className="chat-float-btn"
        onClick={() => setChatOpen(!chatOpen)}
      >
        💬
      </div>

      {/* Chatbot */}
      {chatOpen && (
        <div className="chatbot">
          <div className="chat-header">
            BrandForge Assistant

            <span
              className="close-btn"
              onClick={() => setChatOpen(false)}
            >
              ✖
            </span>
          </div>

          <div className="chat-body">
            <p>
              👋 Hello! How can we assist you today?
            </p>

            <div className="chat-buttons">

              <a
                href="https://wa.me/917678186377?text=Website Development"
                target="_blank"
                rel="noreferrer"
              >
                Website Development
              </a>

              <a
                href="https://wa.me/918750500178?text=SEO Services"
                target="_blank"
                rel="noreferrer"
              >
                SEO Services
              </a>

              <a
                href="https://wa.me/917678186377?text=WhatsApp Automation"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Automation
              </a>

              <a
                href="https://wa.me/918750500178?text=Social Media Marketing"
                target="_blank"
                rel="noreferrer"
              >
                Social Media Marketing
              </a>

            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 BrandForge. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default BrandForgeWebsite;
