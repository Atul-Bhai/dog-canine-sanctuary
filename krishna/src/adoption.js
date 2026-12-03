import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./adoption.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const WHY_ADOPT = [
  {
    num: "1",
    title: "Zero Adoption Charges",
    desc: "Adoption is completely free for verified, caring families.",
  },
  {
    num: "2",
    title: "Full Medical Record",
    desc: "Every dog comes with vaccination and vet checkup details.",
  },
  {
    num: "3",
    title: "Post-Adoption Diet Support",
    desc: "Guidance from our Surat team on daily nutrition and care.",
  },
  {
    num: "4",
    title: "24/7 Helpline: +91 81401 89202",
    desc: "Direct assistance from our sanctuary adoption desk.",
  },
];

function Adoption() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const preselectedDog = searchParams.get("dog") || "";
  const urlQuery = (searchParams.get("q") || "").trim();

  const [dogs, setDogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dog: preselectedDog,
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    fetch(`${API_URL}/api/dogs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.dogs)) {
          const available = data.dogs.filter((d) => d.status === "Available");
          setDogs(available);
        }
      })
      .catch(() => {});
  }, []);

  const filteredDogs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return dogs;
    return dogs.filter((d) => {
      const name = String(d.name || "").toLowerCase();
      const breed = String(d.breed || "").toLowerCase();
      const age = String(d.age || "").toLowerCase();
      const gender = String(d.gender || "").toLowerCase();
      return (
        name.includes(q) ||
        breed.includes(q) ||
        age.includes(q) ||
        gender.includes(q)
      );
    });
  }, [dogs, searchTerm]);

  useEffect(() => {
    if (preselectedDog) {
      setFormData((prev) => ({ ...prev, dog: preselectedDog }));
      return;
    }

    if (searchTerm.trim() && filteredDogs.length > 0) {
      setFormData((prev) => {
        const stillMatches = filteredDogs.some(
          (d) => d.name.toLowerCase() === prev.dog.toLowerCase()
        );
        return stillMatches ? prev : { ...prev, dog: filteredDogs[0].name };
      });
      return;
    }

    if (!searchTerm.trim() && dogs.length > 0) {
      setFormData((prev) => ({ ...prev, dog: prev.dog || dogs[0].name }));
    }
  }, [preselectedDog, searchTerm, filteredDogs, dogs]);

  const selectedDogObj = dogs.find(
    (d) => d.name.toLowerCase() === formData.dog.toLowerCase()
  );

  const handleClearSearch = () => {
    setSearchTerm("");
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("q");
    setSearchParams(nextParams);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/adoption`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          dog: dogs[0]?.name || "",
          message: "",
        });
      } else {
        setErrorMsg(data.message || "Failed to submit adoption request.");
      }
    } catch {
      setErrorMsg("Backend disconnected. Please check server connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="adoption-page">
      <div className="adoption-container">
        {/* TOP BAR */}
        <div className="adoption-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="adoption-back-btn"
          >
            ← Back
          </button>

          <span className="adoption-fee-pill">
            ✓ Verified Sanctuary Adoption • ₹0 Fee
          </span>
        </div>

        {/* NAVY HERO BANNER */}
        <section className="adoption-hero">
          <div className="adoption-hero-grid">
            <div>
              <span className="adoption-hero-badge">
                DOGCANINE SANCTUARY • SURAT
              </span>
              <h1>
                Adopt a <span>Loving Companion</span>
              </h1>
              <p>
                Fill in your details below — our sanctuary team will contact you
                for a smooth, zero-fee home verification and handover.
              </p>
            </div>

            <div className="adoption-hero-stats">
              <div className="adoption-stat-box">
                <strong>₹0 Fee</strong>
                <span>Verified Adoption</span>
              </div>
              <div className="adoption-stat-box">
                <strong>Vet Checked</strong>
                <span>Vaccinated &amp; Dewormed</span>
              </div>
              <div className="adoption-stat-box">
                <strong>{filteredDogs.length} Dogs</strong>
                <span>
                  {searchTerm.trim() ? "Matching Search" : "Available Now"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2-COLUMN FULL-WIDTH LAYOUT */}
        <div className="adoption-grid">
          {/* LEFT: APPLICATION FORM */}
          <div className="adoption-card">
            <div className="adoption-card-banner navy">
              <span>Adopter &amp; Home Verification Details</span>
              <span className="adoption-banner-chip">ZERO-FEE PROCESS</span>
            </div>

            <div className="adoption-card-body">
              {searchTerm.trim() && (
                <div className="adoption-search-status">
                  <span>
                    Showing <strong>{filteredDogs.length}</strong> match(es) for{" "}
                    <strong>&ldquo;{searchTerm.trim()}&rdquo;</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="adoption-clear-btn"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {submitted && (
                <div className="adoption-alert-success">
                  <strong>Adoption Request Submitted!</strong> Our sanctuary team
                  will reach out within 24 hours.
                </div>
              )}

              {errorMsg && (
                <div className="adoption-alert-error">{errorMsg}</div>
              )}

              <form onSubmit={handleSubmit} className="adoption-form">
                <div className="adoption-form-row">
                  <div className="adoption-field">
                    <label htmlFor="adopt-name">FULL NAME *</label>
                    <input
                      id="adopt-name"
                      className="adoption-input"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="adoption-field">
                    <label htmlFor="adopt-phone">MOBILE NUMBER *</label>
                    <input
                      id="adopt-phone"
                      type="tel"
                      className="adoption-input"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="adoption-form-row">
                  <div className="adoption-field">
                    <label htmlFor="adopt-email">EMAIL ADDRESS *</label>
                    <input
                      id="adopt-email"
                      type="email"
                      className="adoption-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="adoption-field">
                    <label htmlFor="adopt-dog">SELECT COMPANION *</label>
                    <select
                      id="adopt-dog"
                      className="adoption-input"
                      value={formData.dog}
                      onChange={(e) =>
                        setFormData({ ...formData, dog: e.target.value })
                      }
                      required
                    >
                      <option value="">
                        {searchTerm.trim() && filteredDogs.length === 0
                          ? `-- No dog found for "${searchTerm.trim()}" --`
                          : "-- Choose an Available Dog --"}
                      </option>
                      {filteredDogs.map((d) => (
                        <option key={d._id} value={d.name}>
                          {d.name} — {d.breed} ({d.age})
                        </option>
                      ))}
                      {preselectedDog &&
                        !filteredDogs.some((d) => d.name === preselectedDog) && (
                          <option value={preselectedDog}>{preselectedDog}</option>
                        )}
                    </select>
                  </div>
                </div>

                <div className="adoption-field">
                  <label htmlFor="adopt-message">
                    HOME ENVIRONMENT &amp; FAMILY DETAILS
                  </label>
                  <textarea
                    id="adopt-message"
                    rows="3"
                    className="adoption-input adoption-textarea"
                    placeholder="Apartment or house, family members, previous pet experience..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="adoption-submit-btn"
                >
                  {loading
                    ? "Submitting..."
                    : "Submit Zero-Fee Adoption Request →"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: COMPANION & MEDICAL SUMMARY */}
          <div className="adoption-card adoption-summary-card">
            <div className="adoption-summary-head">
              <span>Companion &amp; Medical Summary</span>
              <span className="adoption-summary-tag">HEALTH VERIFIED</span>
            </div>

            {selectedDogObj ? (
              <div className="adoption-summary-body">
                <div className="adoption-dog-profile">
                  <img src={selectedDogObj.image} alt={selectedDogObj.name} />
                  <div>
                    <h3>{selectedDogObj.name}</h3>
                    <div className="adoption-dog-meta">
                      {selectedDogObj.breed} • {selectedDogObj.age} •{" "}
                      {selectedDogObj.gender || "Male"}
                    </div>
                    <span className="adoption-health-badge">
                      {selectedDogObj.medicalStatus || "Healthy & Vaccinated"}
                    </span>
                  </div>
                </div>

                <div className="adoption-spec-list">
                  <div>
                    <span>Sanctuary Adoption Fee</span>
                    <strong className="is-free">FREE (₹0)</strong>
                  </div>
                  <div>
                    <span>Vaccination &amp; Deworming</span>
                    <strong className="is-free">Included</strong>
                  </div>
                  <div>
                    <span>Assigned Vet</span>
                    <strong>
                      {selectedDogObj.assignedDoctor || "Dr. Aarav Sharma"}
                    </strong>
                  </div>
                  <div>
                    <span>Daily Diet Chart</span>
                    <strong className="is-diet">
                      {selectedDogObj.dietPlan || "Balanced Sanctuary Diet"}
                    </strong>
                  </div>
                </div>

                <div className="adoption-total-row">
                  <span>Total Payable</span>
                  <strong>₹0</strong>
                </div>
              </div>
            ) : (
              <div className="adoption-empty-summary">
                {searchTerm.trim() && filteredDogs.length === 0
                  ? `No available dog matched "${searchTerm.trim()}". Click Clear Search to see all available dogs.`
                  : "Select a dog from the form to view medical and diet details."}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM HIGHLIGHTS */}
        <section className="adoption-why-card">
          <span className="adoption-amber-tag">SANCTUARY PROMISE</span>
          <h2>Why Adopt From DogCanine Sanctuary?</h2>

          <div className="adoption-why-grid">
            {WHY_ADOPT.map((item) => (
              <div key={item.num} className="adoption-why-item">
                <span className="adoption-why-num">{item.num}</span>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Adoption;