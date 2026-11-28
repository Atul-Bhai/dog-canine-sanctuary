import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./about.css";

function About() {
  const navigate = useNavigate();

  const pillars = [
    {
      tag: "24/7 EMERGENCY RESCUE",
      title: "Rapid Street Rescue & Shelter",
      image:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=85",
      desc: "Immediate response for injured, sick, or abandoned dogs across Surat with safe transport and recovery kennels.",
    },
    {
      tag: "VETERINARY & DIET CARE",
      title: "Medical & Nutrition Support",
      image:
        "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=85",
      desc: "Routine vaccinations, deworming, injury treatment, and breed-specific daily meal plans monitored by senior vets.",
    },
    {
      tag: "RESPONSIBLE ADOPTION",
      title: "Loving Forever Homes",
      image:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=85",
      desc: "Transparent health records, temperament guidance, and smooth adoption matching so every dog finds a caring family.",
    },
  ];

  const careSteps = [
    {
      step: "01",
      title: "Rescue & Intake",
      desc: "Injured or stray dogs are safely brought to the sanctuary, cleaned, and placed in calm observation.",
    },
    {
      step: "02",
      title: "Vet Check & Vaccination",
      desc: "Doctors examine health, treat wounds or infections, and update vaccination and deworming schedules.",
    },
    {
      step: "03",
      title: "Balanced Daily Diet",
      desc: "Puppies, adults, and recovering dogs receive fresh, portioned meals suited to their age and health.",
    },
    {
      step: "04",
      title: "Family Adoption",
      desc: "Healthy, friendly dogs are matched with caring adopters along with complete care and feeding guidance.",
    },
  ];

  const facilities = [
    "Clean, well-ventilated kennels & shaded resting areas",
    "Dedicated isolation & recovery space for injured dogs",
    "Regular vaccination, deworming & health checkups",
    "Age & breed-wise morning and evening meal schedules",
    "Friendly socialization & daily exercise routines",
    "Guidance for first-time and experienced dog adopters",
  ];

  return (
    <div className="about-page">
      {/* NAVY HERO */}
      <section className="about-hero">
        <div className="about-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="about-back-btn"
          >
            ← Back
          </button>
          <span className="about-top-chip">🐾 DogCanine Sanctuary • Surat</span>
        </div>

        <div className="about-hero-grid">
          <div>
            <span className="about-pill">ABOUT DOG CANINE SANCTUARY</span>
            <h1>
              Safe Shelter, Healing &amp;{" "}
              <span>Loving Homes in Surat</span>
            </h1>
            <p>
              Surat Dog Canine Sanctuary is dedicated to rescuing street dogs in
              need, providing complete veterinary and nutritional care, and
              connecting healthy, vaccinated companions with responsible families.
            </p>
            <div className="about-actions">
              <Link to="/adoption" className="about-btn-primary">
                Adopt a Dog →
              </Link>
              <Link to="/rescue" className="about-btn-secondary">
                Report a Rescue
              </Link>
            </div>
          </div>

          <div className="about-hero-card">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85"
              alt="Dog Canine Sanctuary Surat"
            />
          </div>
        </div>
      </section>

      {/* SANCTUARY HIGHLIGHTS */}
      <section className="about-section">
        <div className="about-stats-grid">
          <div className="about-stat-card">
            <strong>24/7</strong>
            <span>Emergency Rescue Desk</span>
          </div>
          <div className="about-stat-card">
            <strong>100%</strong>
            <span>Vaccinated &amp; Vet Checked</span>
          </div>
          <div className="about-stat-card">
            <strong>Daily</strong>
            <span>Fresh Nutritious Meals</span>
          </div>
          <div className="about-stat-card">
            <strong>Surat</strong>
            <span>Dedicated Care &amp; Adoption Hub</span>
          </div>
        </div>

        {/* SANCTUARY PILLARS WITH IMAGES */}
        <div className="about-architecture-box about-card-navy">
          <span className="about-sub-pill">WHAT WE DO</span>
          <h2>Our Sanctuary Pillars</h2>
          <p className="about-arch-desc">
            Every dog in our care receives medical attention, proper daily
            nutrition, and a safe environment until they find a permanent home.
          </p>

          <div className="about-modules-grid">
            {pillars.map((item) => (
              <div key={item.title} className="about-module-card">
                <div className="about-card-img-wrap">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="about-card-content">
                  <small>{item.tag}</small>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HOW CARE & ADOPTION WORKS */}
        <div className="about-architecture-box about-card-amber about-top-gap">
          <span className="about-sub-pill">CARE JOURNEY</span>
          <h2>How Our Shelter &amp; Adoption Works</h2>
          <p className="about-arch-desc">
            From rescue call to a happy home, every step is focused on safety,
            recovery, and long-term wellbeing.
          </p>

          <div className="about-steps-grid">
            {careSteps.map((item) => (
              <div key={item.step} className="about-step-card">
                <span className="about-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FACILITIES + SUPPORT BANNER */}
        <div className="about-facilities-grid about-top-gap">
          <div className="about-architecture-box about-card-navy">
            <span className="about-sub-pill">SHELTER STANDARDS</span>
            <h2>Care &amp; Shelter Facilities</h2>

            <div className="about-facility-banner-img">
              <img
                src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1000&q=85"
                alt="Sanctuary Kennel and Care Environment"
              />
            </div>

            <ul className="about-checklist">
              {facilities.map((point) => (
                <li key={point}>
                  <span>✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-support-box">
            <span className="about-support-badge">SUPPORT OUR MISSION</span>
            <h2>Every Meal &amp; Rescue Counts</h2>
            <p>
              You can help street dogs in Surat by adopting a vaccinated companion,
              sponsoring daily meals, or joining as a volunteer.
            </p>
            <div className="about-support-actions">
              <Link to="/donate" className="about-support-white">
                Support • ₹500 Meal
              </Link>
              <Link to="/volunteer" className="about-support-outline">
                Become a Volunteer
              </Link>
              <Link to="/contact" className="about-support-outline">
                Contact Sanctuary
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;