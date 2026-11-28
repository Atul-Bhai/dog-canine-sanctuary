import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./contact.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setErrorMsg(data.message || "Failed to send message.");
      }
    } catch {
      setErrorMsg("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      icon: "📞",
      title: "Call Us",
      lines: ["+91 81401 89202", "24/7 Rescue & Adoption Desk"],
      note: "Available 24/7 For Rescue & Queries",
      featured: false,
    },
    {
      icon: "✉️",
      title: "Email Us",
      lines: ["atul7179@gmail.com", "Surat Sanctuary Support"],
      note: "For Adoption, Care & General Inquiry",
      featured: true,
    },
    {
      icon: "📍",
      title: "Visit Us",
      lines: [
        "Dindoli / Vesu Area",
        "Surat, Gujarat 394210",
        "Gujarat, India",
      ],
      note: "Sanctuary & Adoption Hub",
      featured: false,
    },
    {
      icon: "🕒",
      title: "Sanctuary Hours",
      lines: ["Mon – Sun: 9:00 AM – 6:00 PM", "Emergency Rescue: Open 24/7"],
      note: "Always Here To Help",
      featured: false,
    },
  ];

  return (
    <main className="contact-page">
      {/* TOP NAVY BANNER */}
      <div className="contact-banner">
        <div className="contact-banner-top">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="contact-back-btn"
          >
            ← Back
          </button>
          <span className="contact-banner-badge">
            🐾 DogCanine Sanctuary • Surat
          </span>
        </div>
        <p className="contact-banner-text">
          Get in touch with our sanctuary and rescue team. We&apos;re here to
          help you adopt a dog, report a rescue, or plan a shelter visit.
        </p>
      </div>

      {/* 4 CENTERED CARDS ROW */}
      <section className="contact-cards-section">
        <div className="contact-cards-grid">
          {contactCards.map((card) => (
            <div
              key={card.title}
              className={`contact-box-card ${
                card.featured ? "is-featured" : ""
              }`}
            >
              <div className="contact-circle-icon">{card.icon}</div>
              <h2 className="contact-box-title">{card.title}</h2>
              <div className="contact-box-lines">
                {card.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <span className="contact-box-note">{card.note}</span>
            </div>
          ))}
        </div>

        {/* MESSAGE FORM SECTION */}
        <div className="contact-form-card">
          <div className="contact-form-header">
            <div>
              <h2>Send us a Message</h2>
              <p>
                Write to us for adoption inquiries, rescue coordination, feeding
                support, or shelter visits.
              </p>
            </div>
            <span className="contact-helpline-tag">
              Helpline: +91 81401 89202
            </span>
          </div>

          {success && (
            <div className="contact-alert-success">
              <strong>Message Sent!</strong> Our sanctuary team will reply
              shortly.
            </div>
          )}

          {errorMsg && <div className="contact-alert-error">{errorMsg}</div>}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  className="contact-input"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  className="contact-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className="contact-input"
                  placeholder="Adoption, Rescue, Visit, or Donation"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                rows="4"
                className="contact-input contact-textarea"
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="contact-submit-btn"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;