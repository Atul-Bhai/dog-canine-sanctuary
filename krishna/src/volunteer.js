import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./volunteer.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const ROLES = [
  {
    name: "Feeding & Kennel Care",
    icon: "🍲",
    hint: "Meals, water bowls & clean shelter spaces",
  },
  {
    name: "Dog Walking & Socialization",
    icon: "🐾",
    hint: "Gentle walks, play & building trust",
  },
  {
    name: "Medical & Vet Assistance",
    icon: "🩺",
    hint: "Supporting vet checks & recovery care",
  },
  {
    name: "Emergency Rescue Transport",
    icon: "🚑",
    hint: "Helping coordinate safe pickup in Surat",
  },
];

function Volunteer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    activity: "Feeding & Kennel Care",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/volunteer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({
          name: "",
          email: "",
          phone: "",
          activity: "Feeding & Kennel Care",
        });
      } else {
        setErrorMsg(data.message || "Failed to register.");
      }
    } catch {
      setErrorMsg("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const shifts = [
    {
      icon: "🌅",
      time: "7:30 AM – 10:30 AM",
      title: "Morning Feeding Shift",
      badge: "DAILY MORNING",
      tone: "navy",
      desc: "Assist caretakers in preparing puppy starter kibble, boiled rice, and clean water bowls.",
    },
    {
      icon: "🌇",
      time: "4:30 PM – 6:30 PM",
      title: "Evening Walk & Socialization",
      badge: "DAILY EVENING",
      tone: "green",
      desc: "Help rescued dogs build confidence and trust with people before adoption.",
    },
    {
      icon: "🩺",
      time: "Sundays",
      title: "Weekend Vet Camp & Grooming",
      badge: "SUNDAY DRIVE",
      tone: "amber",
      desc: "Support our veterinary doctors during anti-tick baths and vaccination drives.",
    },
  ];

  const activeRoleInfo =
    ROLES.find((r) => r.name === form.activity) || ROLES[0];

  return (
    <main className="volunteer-page">
      <div className="volunteer-container">
        {/* TOP BAR */}
        <div className="volunteer-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="volunteer-back-btn"
          >
            ← Back
          </button>

          <span className="volunteer-program-pill">
            🐾 Community Volunteer Program • Surat
          </span>
        </div>

        {/* NAVY HERO BANNER */}
        <section className="volunteer-hero-banner">
          <div className="volunteer-hero-top">
            <div>
              <span className="volunteer-hero-badge">
                DOGCANINE SANCTUARY • SURAT
              </span>
              <h1>
                Become a <span>Sanctuary Volunteer</span>
              </h1>
              <p>
                Join our feeding, walking, medical assistance, and care shifts at
                DogCanine Sanctuary and help rescued dogs heal and find loving
                homes.
              </p>
            </div>

            <div className="volunteer-hero-stats">
              <div className="volunteer-hero-stat">
                <strong>3 Shifts</strong>
                <span>Morning, Evening &amp; Sunday</span>
              </div>
              <div className="volunteer-hero-stat">
                <strong>4 Roles</strong>
                <span>Care, Walk, Vet &amp; Rescue</span>
              </div>
              <div className="volunteer-hero-stat">
                <strong>Surat Hub</strong>
                <span>Guided by Care Team</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2-COLUMN FULL-WIDTH GRID */}
        <div className="volunteer-grid">
          {/* LEFT: ENROLLMENT FORM */}
          <div className="volunteer-form-card">
            <div className="volunteer-form-banner">
              <span>Sanctuary Volunteer Enrollment Form</span>
              <span className="volunteer-banner-chip">OPEN FOR REGISTRATION</span>
            </div>

            <div className="volunteer-form-body">
              {success && (
                <div className="volunteer-alert-success">
                  <strong>Registration Submitted!</strong> Our team will review
                  your profile and assign a shift soon.
                </div>
              )}

              {errorMsg && (
                <div className="volunteer-alert-error">{errorMsg}</div>
              )}

              <form onSubmit={handleSubmit} className="volunteer-form">
                <div className="volunteer-field">
                  <label htmlFor="vol-name">FULL NAME *</label>
                  <input
                    id="vol-name"
                    className="volunteer-input"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="volunteer-form-row">
                  <div className="volunteer-field">
                    <label htmlFor="vol-email">EMAIL ADDRESS *</label>
                    <input
                      id="vol-email"
                      type="email"
                      className="volunteer-input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="volunteer-field">
                    <label htmlFor="vol-phone">MOBILE NUMBER *</label>
                    <input
                      id="vol-phone"
                      type="tel"
                      className="volunteer-input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="volunteer-field">
                  <label>QUICK ROLE PICKER *</label>
                  <div className="volunteer-role-picker">
                    {ROLES.map((role) => {
                      const selected = form.activity === role.name;
                      return (
                        <button
                          key={role.name}
                          type="button"
                          onClick={() =>
                            setForm({ ...form, activity: role.name })
                          }
                          className={`volunteer-role-chip ${
                            selected ? "is-selected" : ""
                          }`}
                        >
                          <span className="volunteer-role-icon">
                            {role.icon}
                          </span>
                          <span>
                            <strong>{role.name}</strong>
                            <small>{role.hint}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="volunteer-field">
                  <label htmlFor="vol-activity">SELECTED VOLUNTEER ROLE *</label>
                  <select
                    id="vol-activity"
                    className="volunteer-input"
                    value={form.activity}
                    onChange={(e) =>
                      setForm({ ...form, activity: e.target.value })
                    }
                  >
                    {ROLES.map((role) => (
                      <option key={role.name} value={role.name}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                  <div className="volunteer-selected-note">
                    {activeRoleInfo.icon} Selected:{" "}
                    <strong>{activeRoleInfo.name}</strong> —{" "}
                    {activeRoleInfo.hint}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="volunteer-submit-btn"
                >
                  {loading ? "Submitting..." : "Register as Volunteer →"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: AVAILABLE SHIFTS */}
          <div className="volunteer-shifts-card">
            <div className="volunteer-shifts-head">
              <div>
                <span className="volunteer-amber-tag">SHIFT SCHEDULE</span>
                <h2>Available Sanctuary Volunteer Shifts</h2>
              </div>
              <span className="volunteer-count-badge">3 SHIFTS</span>
            </div>

            <div className="volunteer-shifts-list">
              {shifts.map((shift) => (
                <div
                  key={shift.title}
                  className={`volunteer-shift-item tone-${shift.tone}`}
                >
                  <div className="volunteer-shift-top">
                    <div className="volunteer-shift-title-wrap">
                      <span className="volunteer-shift-emoji">
                        {shift.icon}
                      </span>
                      <strong className="volunteer-shift-title">
                        {shift.title} ({shift.time})
                      </strong>
                    </div>
                    <span className="volunteer-shift-badge">{shift.badge}</span>
                  </div>
                  <p>{shift.desc}</p>
                </div>
              ))}
            </div>

            <div className="volunteer-footer-note">
              <span>Want to support meals or reach out directly?</span>
              <div className="volunteer-footer-links">
                <Link to="/donate" className="volunteer-chip-link">
                  Support • ₹500 Meal
                </Link>
                <Link to="/contact" className="volunteer-chip-link">
                  Contact Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Volunteer;