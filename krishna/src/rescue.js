import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./rescue.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const QUICK_CONDITIONS = [
  "Road Accident / Injury",
  "Bleeding / Open Wound",
  "Sick / Weak / Fever",
  "Trapped Puppy / Distressed",
];

const FIRST_AID_STEPS = [
  {
    num: "01",
    title: "Move Away From Traffic",
    desc: "If it is safe to do so, guide or move the injured dog to a quiet, shaded spot away from vehicles.",
  },
  {
    num: "02",
    title: "Offer Fresh Water",
    desc: "Keep clean, cool water in a shallow bowl nearby without forcing the dog to drink.",
  },
  {
    num: "03",
    title: "Avoid Human Medicines",
    desc: "Never give Paracetamol, Ibuprofen, or human painkillers — they are harmful to dogs.",
  },
  {
    num: "04",
    title: "Stay Reachable on Phone",
    desc: "Keep your phone active and share clear landmarks so the rescue ambulance can reach quickly.",
  },
];

function Rescue() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    reporterName: "",
    phone: "",
    location: "",
    condition: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleQuickTag = (tag) => {
    setForm((prev) => {
      if (!prev.condition.trim()) {
        return { ...prev, condition: tag };
      }
      if (prev.condition.includes(tag)) return prev;
      return { ...prev, condition: `${tag} — ${prev.condition}` };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/rescue`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ reporterName: "", phone: "", location: "", condition: "" });
      } else {
        setErrorMsg(data.message || "Unable to submit rescue alert.");
      }
    } catch {
      setErrorMsg(
        "Backend connection error. Call +91 81401 89202 immediately."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="rescue-page">
      <div className="rescue-container">
        {/* TOP BAR */}
        <div className="rescue-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rescue-back-btn"
          >
            ← Back
          </button>

          <span className="rescue-live-pill">
            <span className="rescue-live-dot" aria-hidden="true"></span>
            24/7 Active Rescue Unit • Surat &amp; Gujarat
          </span>
        </div>

        {/* PAGE HEADER */}
        <section className="rescue-hero">
          <div className="rescue-hero-grid">
            <div>
              <span className="rescue-hero-badge">
                EMERGENCY RESPONSE • DOGCANINE SANCTUARY
              </span>
              <h1>
                Emergency <span>Dog Rescue</span>
              </h1>
              <p>
                Report an injured, sick, or distressed street dog in Surat with
                exact landmark details so our ambulance and care team can respond
                fast.
              </p>
            </div>

            <div className="rescue-hero-stats">
              <div className="rescue-hero-stat">
                <strong>24/7</strong>
                <span>Ambulance Desk</span>
              </div>
              <div className="rescue-hero-stat">
                <strong>Surat</strong>
                <span>Local Field Coverage</span>
              </div>
              <div className="rescue-hero-stat">
                <strong>Vet Care</strong>
                <span>Trauma &amp; Recovery</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2-COLUMN FULL-WIDTH GRID */}
        <div className="rescue-grid">
          {/* LEFT: RESCUE ALERT FORM */}
          <div className="rescue-form-card">
            <div className="rescue-form-banner">
              <span>Dispatch Emergency Dog Ambulance</span>
              <span className="rescue-banner-chip">URGENT ALERT</span>
            </div>

            <div className="rescue-form-body">
              {success && (
                <div className="rescue-alert-success">
                  <strong>Rescue Alert Sent!</strong> Our rescue team and Admin
                  Dashboard have received your report.
                </div>
              )}

              {errorMsg && (
                <div className="rescue-alert-error">{errorMsg}</div>
              )}

              <form onSubmit={handleSubmit} className="rescue-form">
                <div className="rescue-form-row">
                  <div className="rescue-field">
                    <label htmlFor="rescue-name">YOUR NAME *</label>
                    <input
                      id="rescue-name"
                      className="rescue-input"
                      placeholder="Enter your name"
                      value={form.reporterName}
                      onChange={(e) =>
                        setForm({ ...form, reporterName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="rescue-field">
                    <label htmlFor="rescue-phone">CONTACT NUMBER *</label>
                    <input
                      id="rescue-phone"
                      type="tel"
                      className="rescue-input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="rescue-field">
                  <label htmlFor="rescue-location">
                    EXACT LANDMARK / STREET LOCATION *
                  </label>
                  <input
                    id="rescue-location"
                    className="rescue-input"
                    placeholder="e.g. Near Dindoli Bridge or Vesu Main Road, Surat"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="rescue-field">
                  <label>QUICK SITUATION TAGS (OPTIONAL)</label>
                  <div className="rescue-quick-tags">
                    {QUICK_CONDITIONS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleQuickTag(tag)}
                        className="rescue-tag-btn"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rescue-field">
                  <label htmlFor="rescue-condition">
                    INJURY / CONDITION DETAILS *
                  </label>
                  <textarea
                    id="rescue-condition"
                    rows="3"
                    className="rescue-input rescue-textarea"
                    placeholder="Describe injury, bleeding, accident, or trapped puppy..."
                    value={form.condition}
                    onChange={(e) =>
                      setForm({ ...form, condition: e.target.value })
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rescue-submit-btn"
                >
                  {loading
                    ? "Dispatching..."
                    : "Send Emergency Rescue Alert →"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: HELPLINE & FIRST AID */}
          <div className="rescue-side-card">
            <div className="rescue-helpline-box">
              <div>
                <div className="rescue-helpline-label">
                  24/7 EMERGENCY HELPLINE
                </div>
                <div className="rescue-helpline-number">+91 81401 89202</div>
                <div className="rescue-helpline-sub">
                  Surat, Gujarat • Rapid Trauma &amp; Ambulance Response
                </div>
              </div>

              <a href="tel:+918140189202" className="rescue-call-btn">
                📞 Call Now
              </a>
            </div>

            <div className="rescue-aid-header">
              <span className="rescue-amber-tag">SAFETY CHECKLIST</span>
              <h2>First-Aid Guidelines Before Ambulance Arrives</h2>
            </div>

            <div className="rescue-aid-grid">
              {FIRST_AID_STEPS.map((step) => (
                <div key={step.num} className="rescue-aid-item">
                  <span className="rescue-aid-num">{step.num}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Rescue;