import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./home.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const FALLBACK_DOGS = [
  {
    _id: "1",
    name: "Bruno",
    breed: "Labrador",
    age: "2 Years",
    gender: "Male",
    location: "Surat, Gujarat",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=90",
    description: "Friendly, playful, house-trained and great with kids.",
    medicalStatus: "Healthy & Vaccinated",
    assignedDoctor: "Dr. Aarav Sharma (Chief Vet)",
    assignedCaretaker: "Ramesh Kumar (Block A)",
    dietPlan:
      "Morning: Boiled Eggs & Kibble | Evening: Boiled Chicken, Rice & Pumpkin",
    status: "Available",
  },
  {
    _id: "2",
    name: "Bella",
    breed: "Golden Retriever",
    age: "3 Years",
    gender: "Female",
    location: "Vesu, Surat",
    image:
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1000&q=90",
    description: "Calm, gentle temperament and fully vaccinated.",
    medicalStatus: "Healthy & Vaccinated",
    assignedDoctor: "Dr. Priya Nair (Senior Vet)",
    assignedCaretaker: "Suresh Patel (Block B)",
    dietPlan:
      "Morning: Curd Rice & Kibble | Evening: Soyabean, Carrots & Rice",
    status: "Available",
  },
  {
    _id: "3",
    name: "Rocky",
    breed: "Indie",
    age: "1 Year",
    gender: "Male",
    location: "Dindoli, Surat",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=90",
    description: "Smart, loyal, energetic and alert guard companion.",
    medicalStatus: "Healthy & Vaccinated",
    assignedDoctor: "Dr. Aarav Sharma (Chief Vet)",
    assignedCaretaker: "Ramesh Kumar (Block A)",
    dietPlan:
      "Morning: Adult Starter | Evening: Chicken Broth, Rice & Beans",
    status: "Available",
  },
  {
    _id: "4",
    name: "Milo",
    breed: "Beagle Mix",
    age: "8 Months",
    gender: "Male",
    location: "Piplod, Surat",
    image:
      "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=1000&q=90",
    description: "Active puppy, loves walks and interactive toys.",
    medicalStatus: "Vaccinated & Dewormed",
    assignedDoctor: "Dr. Priya Nair (Senior Vet)",
    assignedCaretaker: "Suresh Patel (Block B)",
    dietPlan: "3 Small Meals: Soft Kibble, Curd Rice & Mashed Pumpkin",
    status: "Available",
  },
];

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = (searchParams.get("q") || "").trim();
  const dogsSectionRef = useRef(null);

  const [dogs, setDogs] = useState(FALLBACK_DOGS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quickViewDog, setQuickViewDog] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/dogs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.dogs) && data.dogs.length > 0) {
          const available = data.dogs.filter((d) => d.status === "Available");
          if (available.length > 0) {
            setDogs(available);
          }
        }
      })
      .catch(() => {});
  }, []);

  // Search query aate hi category reset karke Dogs section par scroll karein
  useEffect(() => {
    if (urlQuery) {
      setSelectedCategory("All");
      if (dogsSectionRef.current) {
        dogsSectionRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [urlQuery]);

  const handleClearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("q");
    setSearchParams(nextParams, { replace: true });
  };

  const filteredDogs = dogs.filter((dog) => {
    const q = urlQuery.toLowerCase();
    const matchesSearch =
      !q ||
      dog.name?.toLowerCase().includes(q) ||
      dog.breed?.toLowerCase().includes(q) ||
      dog.age?.toLowerCase().includes(q) ||
      dog.description?.toLowerCase().includes(q);

    const matchesCat =
      selectedCategory === "All" ||
      (selectedCategory === "Puppy" &&
        dog.age?.toLowerCase().includes("month")) ||
      (selectedCategory === "Vaccinated" &&
        dog.medicalStatus?.toLowerCase().includes("vaccinated")) ||
      dog.breed?.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCat;
  });

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🐾</span> SURAT DOG CANINE SANCTUARY
            </div>
            <h1>
              Safe Shelter &amp; Care
              <span>For Every Dog</span>
            </h1>
            <p className="hero-description">
              Adopt healthy vaccinated dogs, report rescue cases, and explore vet
              diet care with a clean, organized sanctuary showcase in Surat.
            </p>
            <div className="hero-buttons">
              <Link to="/adoption" className="premium-btn primary-btn">
                Explore Adoption →
              </Link>
              <Link to="/rescue" className="premium-btn secondary-btn">
                24/7 Rescue
              </Link>
            </div>
            <div className="trust-points">
              <div>
                <span>✓</span>
                <p>Vet &amp; Diet Checked</p>
              </div>
              <div>
                <span>✓</span>
                <p>₹0 Adoption Fee</p>
              </div>
              <div>
                <span>✓</span>
                <p>Surat Care Hub</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85"
                alt="Sanctuary Dogs"
              />
              <div className="hero-image-overlay">
                <div>
                  <small>SANCTUARY COMPANIONS</small>
                  <strong>Ready for Loving Homes</strong>
                </div>
                <span className="hero-paw">🐾</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-wrapper">
        <div className="stats-card">
          <div className="stat-item">
            <span>🐶</span>
            <strong>{filteredDogs.length}+</strong>
            <p>Available Dogs</p>
          </div>
          <div className="stat-item">
            <span>🩺</span>
            <strong>100%</strong>
            <p>Vet &amp; Diet Guided</p>
          </div>
          <div className="stat-item">
            <span>🚑</span>
            <strong>24/7</strong>
            <p>Rescue Support</p>
          </div>
          <div className="stat-item">
            <span>🏡</span>
            <strong>₹0</strong>
            <p>Adoption Fee</p>
          </div>
        </div>
      </div>

      {/* MISSION */}
      <section className="mission-section">
        <div className="section-container">
          <div className="mission-grid">
            <div className="mission-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85"
                alt="Dog Care Mission"
                className="mission-image"
              />
              <div className="mission-badge">
                <span>💛</span>
                <strong>Clean &amp; Transparent Care</strong>
              </div>
            </div>

            <div className="mission-content">
              <div className="section-label">OUR MISSION</div>
              <h2>
                Structured Shelter{" "}
                <span>And Companion Care</span>
              </h2>
              <p>
                Every dog profile includes age, breed, assigned vet, caretaker,
                and daily meal guidance so adopters know what to expect.
              </p>
              <p>
                From street rescue and vaccination in Surat to daily nutrition and
                family adoption, our sanctuary puts each dog&apos;s health first.
              </p>
              <Link to="/about" className="dark-btn">
                About Our Sanctuary →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AVAILABLE DOGS */}
      <section className="dogs-section" ref={dogsSectionRef}>
        <div className="section-container">
          <div className="section-heading">
            <span className="heading-pill">ADOPTION CATALOG</span>
            <h2>
              Dogs Ready For <span>Adoption</span>
            </h2>
            <p>
              {urlQuery
                ? `Showing ${filteredDogs.length} result(s) for "${urlQuery}"`
                : "Filter by category or open Quick View for full care details."}
            </p>
          </div>

          <div className="dog-filter-bar">
            {[
              "All",
              "Indie",
              "Labrador",
              "Golden Retriever",
              "Puppy",
              "Vaccinated",
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={
                  selectedCategory === cat
                    ? "dog-filter-btn active"
                    : "dog-filter-btn"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredDogs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 16px" }}>
              <p style={{ marginBottom: "14px", color: "#475569" }}>
                No dog found matching &ldquo;{urlQuery}&rdquo;.
              </p>
              {urlQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="outline-btn"
                >
                  Show All Dogs
                </button>
              )}
            </div>
          ) : (
            <div className="dogs-grid">
              {filteredDogs.map((dog) => (
                <div key={dog._id || dog.name} className="dog-card">
                  <div className="dog-card-media">
                    <img src={dog.image} alt={dog.name} />
                    <span className="dog-card-badge">
                      {dog.medicalStatus || "Available"}
                    </span>
                  </div>

                  <div className="dog-card-body">
                    <h3 className="dog-card-title">{dog.name}</h3>
                    <div className="dog-card-tags">
                      <span className="dog-tag-breed">{dog.breed}</span>
                      <span className="dog-tag-age">{dog.age}</span>
                    </div>
                    <p className="dog-card-desc">{dog.description}</p>

                    <div className="dog-card-actions">
                      <button
                        type="button"
                        onClick={() => setQuickViewDog(dog)}
                        className="dog-quick-btn"
                      >
                        Quick View
                      </button>
                      <Link
                        to={`/adoption?dog=${encodeURIComponent(dog.name)}`}
                        className="dog-card-btn"
                      >
                        Adopt Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="center-button">
            {urlQuery ? (
              <button
                type="button"
                onClick={handleClearSearch}
                className="outline-btn"
              >
                Clear Search &amp; View All Dogs
              </button>
            ) : (
              <Link to="/adoption" className="outline-btn">
                Adopt Now →
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="cta-content">
          <div className="cta-icon">🐾</div>
          <h2>Want To Help Or Adopt?</h2>
          <p>
            Submit an adoption request, report a rescue case, sponsor daily
            meals, or reach out to our team anytime.
          </p>
          <div className="cta-buttons">
            <Link to="/adoption" className="cta-white-btn">
              Start Adoption
            </Link>
            <Link to="/donate" className="cta-amber-btn">
              Support • ₹500 Meal
            </Link>
            <Link to="/contact" className="cta-outline-btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <div className="final-message">
        <div>
          <h3>Dog Canine Sanctuary — Surat Care &amp; Adoption</h3>
          <p>
            24/7 Emergency Rescue • Routine Vaccination • Balanced Daily Nutrition
          </p>
        </div>
        <Link to="/care">Vet &amp; Diet Guide →</Link>
      </div>

      {/* QUICK VIEW MODAL */}
      {quickViewDog && (
        <div
          className="quick-view-backdrop"
          onClick={() => setQuickViewDog(null)}
        >
          <div
            className="quick-view-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="quick-view-header">
              <h3>
                {quickViewDog.name} ({quickViewDog.breed})
              </h3>
              <button
                type="button"
                className="quick-view-close"
                onClick={() => setQuickViewDog(null)}
              >
                ✕
              </button>
            </div>
            <p className="quick-view-desc">{quickViewDog.description}</p>
            <div className="quick-view-meta">
              <div>
                <strong>Age:</strong> {quickViewDog.age} •{" "}
                <strong>Gender:</strong> {quickViewDog.gender || "Male"}
              </div>
              <div>
                <strong>Vet:</strong>{" "}
                {quickViewDog.assignedDoctor || "Dr. Aarav Sharma"}
              </div>
              <div>
                <strong>Caretaker:</strong>{" "}
                {quickViewDog.assignedCaretaker ||
                  quickViewDog.caretaker ||
                  "Ramesh Kumar"}
              </div>
              <div>
                <strong>Diet:</strong> {quickViewDog.dietPlan}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;