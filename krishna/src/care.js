import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./care.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Care() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState([]);
  const [selectedStage, setSelectedStage] = useState("All");
  const [activeToxicFood, setActiveToxicFood] = useState(null);
  const [activeStaffMember, setActiveStaffMember] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/staff`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStaff(data.staff || []);
      })
      .catch(() => {});
  }, []);

  const dietPlans = [
    {
      id: "Puppy",
      stage: "Puppies (0 – 12 Months)",
      frequency: "4 Small Meals / Day",
      waterNote: "Fresh lukewarm/room-temperature water 24/7",
      image:
        "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=900&q=85",
      recommended:
        "Soft Puppy Starter Kibble, Boiled Rice, Fresh Curd (Dahi), Mashed Pumpkin & Vet Calcium Syrup.",
      avoid:
        "Excess cow milk, hard raw bones, spicy or sugary human food.",
      schedule: [
        "8:00 AM — Soaked Puppy Starter Kibble + Warm Water",
        "1:00 PM — Soft Boiled Rice + Fresh Curd (Dahi)",
        "5:30 PM — Mashed Pumpkin + Vet Calcium / Multivitamin Drops",
        "9:00 PM — Puppy Kibble + Boneless Boiled Chicken/Paneer",
      ],
    },
    {
      id: "Adult",
      stage: "Adult Sanctuary Dogs (1 – 7 Years)",
      frequency: "2 Balanced Meals / Day",
      waterNote: "2.5 – 3 Litres clean drinking water daily",
      image:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85",
      recommended:
        "Boiled Chicken / Eggs / Soyabean, Brown or White Rice, Carrots, Green Beans & Adult Kibble.",
      avoid:
        "Chocolate, Grapes, Raisins, Onion, Garlic, and oily/fried leftovers.",
      schedule: [
        "8:30 AM — Adult Dry Kibble + 2 Boiled Eggs / Curd",
        "4:00 PM — Light Dental Chew / Carrot Sticks",
        "7:30 PM — Boiled Chicken or Soyabean + Rice + Boiled Beans & Carrots",
      ],
    },
    {
      id: "Recovery",
      stage: "Senior & Injured Dogs (Recovery Ward)",
      frequency: "3 Soft Meals / Day",
      waterNote: "Electrolyte hydration + Vet-monitored intake",
      image:
        "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=85",
      recommended:
        "Warm Chicken/Veg Bone Broth, Soft Khichdi, Omega-3 Coat Supplements & Prescribed Medicines.",
      avoid:
        "Hard dry kibble, high-salt snacks, and unprescribed human painkillers.",
      schedule: [
        "8:00 AM — Soft Moong Dal & Rice Khichdi + Morning Antibiotic/Pain Meds",
        "2:00 PM — Warm Bone/Veg Broth + Omega-3 & Joint Supplement",
        "8:00 PM — Mashed Chicken/Paneer Rice + Night Recovery Medication",
      ],
    },
  ];

  const toxicFoods = [
    {
      name: "Chocolate & Caffeine",
      risk: "HIGHLY TOXIC • HEART",
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=700&q=80",
      reason:
        "Contains theobromine which causes severe heart arrhythmia, tremors, and nervous system toxicity.",
      symptoms:
        "Restlessness, heavy panting, vomiting, fast heartbeat, and muscle tremors within 2–4 hours.",
      firstAid:
        "Do NOT wait for symptoms. Note how much chocolate was eaten and rush to our Vet Hospital or call +91 81401 89202 immediately.",
    },
    {
      name: "Onion, Garlic & Chives",
      risk: "BLOOD CELL DAMAGE",
      image:
        "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80",
      reason:
        "Destroys red blood cells in dogs, leading to life-threatening hemolytic anemia and weakness.",
      symptoms:
        "Pale gums, extreme weakness, dark/reddish urine, loss of appetite, and rapid breathing.",
      firstAid:
        "Stop all human gravy/sabzi immediately. Offer fresh water and bring the dog for a CBC blood checkup.",
    },
    {
      name: "Grapes & Raisins",
      risk: "KIDNEY FAILURE",
      image:
        "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=700&q=80",
      reason:
        "Even a small handful can trigger sudden, irreversible acute kidney failure in dogs.",
      symptoms:
        "Repeated vomiting within a few hours, lethargy, abdominal pain, and reduced urination.",
      firstAid:
        "Immediate emergency IV fluid therapy by a veterinary doctor is critical within the first 6 hours.",
    },
    {
      name: "Cooked Chicken Bones",
      risk: "INTERNAL PUNCTURE",
      image:
        "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80",
      reason:
        "Cooked bones become brittle, splinter into sharp needles, and can choke or puncture the stomach.",
      symptoms:
        "Gagging, pawing at mouth, bloody stool, whining when belly is touched, or straining.",
      firstAid:
        "Never pull a bone stuck deep in the throat. Keep the dog calm and visit our X-Ray & Trauma Unit right away.",
    },
    {
      name: "Sweets, Mithai & Xylitol",
      risk: "LIVER & SUGAR CRASH",
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80",
      reason:
        "Causes a rapid insulin spike, dangerous blood sugar crash, seizures, and liver damage.",
      symptoms:
        "Sudden wobbling, loss of coordination, collapse, or seizures within 30–60 minutes.",
      firstAid:
        "Rub a tiny drop of honey/glucose water on the gums only if conscious, and transport to a vet immediately.",
    },
    {
      name: "Spicy & Oily Fried Food",
      risk: "PANCREATITIS",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
      reason:
        "Heavy masalas, salt, and deep-fried snacks cause painful pancreatitis, vomiting, and dehydration.",
      symptoms:
        "Hunched back posture, severe diarrhea, continuous vomiting, and fever.",
      firstAid:
        "Withhold food for 12 hours, give small sips of vet ORS/water, and consult our vet for anti-emetic meds.",
    },
  ];

  const visiblePlans =
    selectedStage === "All"
      ? dietPlans
      : dietPlans.filter((p) => p.id === selectedStage);

  const isSingleSelected = selectedStage !== "All";

  return (
    <main className="care-page">
      <div className="care-container">
        {/* TOP BAR */}
        <div className="care-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="care-back-btn"
          >
            ← Back
          </button>

          <span className="care-top-badge">
            🐾 Vet Nutrition &amp; Daily Care • Surat
          </span>
        </div>

        {/* NAVY HERO BANNER */}
        <section className="care-hero">
          <div className="care-hero-grid">
            <div>
              <span className="care-hero-pill">
                VETERINARY NUTRITION &amp; CARE GUIDE
              </span>
              <h1>
                Diet, Daily Care &amp; <span>Vet Supervision</span>
              </h1>
              <p>
                Stage-wise feeding schedules, prohibited food warnings, and duty
                roster information for DogCanine Sanctuary in Surat.
              </p>

              <div className="care-hero-actions">
                <Link to="/rescue" className="care-btn-danger">
                  Report Injured Dog
                </Link>
                <Link to="/donate" className="care-btn-amber">
                  Sponsor Care
                </Link>
              </div>

              <div className="care-hero-stats">
                <div className="care-stat-box">
                  <strong>3 Stages</strong>
                  <span>Puppy, Adult &amp; Recovery</span>
                </div>
                <div className="care-stat-box">
                  <strong>6 Toxins</strong>
                  <span>Safety &amp; First-Aid Guide</span>
                </div>
                <div className="care-stat-box">
                  <strong>24/7 Vet</strong>
                  <span>Sanctuary Care Support</span>
                </div>
              </div>
            </div>

            <div className="care-hero-media">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=85"
                alt="Veterinary Dog Checkup"
              />
            </div>
          </div>
        </section>

        {/* STAGE-WISE DIET CHART */}
        <section className="care-section-card care-card-navy">
          <div className="care-section-head">
            <div>
              <span className="care-sub-pill">NUTRITION CHART</span>
              <h2>Stage-Wise Dog Diet &amp; Feeding Chart</h2>
              <p>
                Select a stage tab to inspect daily meals, approved foods, and
                items to avoid.
              </p>
            </div>

            <div className="care-stage-tabs">
              {[
                { id: "All", label: "All Stages" },
                { id: "Puppy", label: "Puppies" },
                { id: "Adult", label: "Adult Dogs" },
                { id: "Recovery", label: "Recovery Ward" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedStage(tab.id)}
                  className={`care-stage-btn ${
                    selectedStage === tab.id ? "is-active" : ""
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {isSingleSelected ? (
            visiblePlans.map((plan) => (
              <div key={plan.stage} className="care-single-plan">
                <div className="care-single-media">
                  <img src={plan.image} alt={plan.stage} />
                  <div className="care-media-caption">
                    <span>{plan.frequency}</span>
                    <span className="care-water-note">{plan.waterNote}</span>
                  </div>
                </div>

                <div>
                  <h3 className="care-single-title">{plan.stage}</h3>

                  <div className="care-schedule-box">
                    <strong>Daily Feeding Schedule:</strong>
                    <ul>
                      {plan.schedule.map((slot) => (
                        <li key={slot}>{slot}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="care-approved-box">
                    <strong>Approved Diet:</strong> {plan.recommended}
                  </div>

                  <div className="care-avoid-box">
                    <strong>Strictly Avoid:</strong> {plan.avoid}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="care-plans-grid">
              {visiblePlans.map((plan) => (
                <article
                  key={plan.stage}
                  onClick={() => setSelectedStage(plan.id)}
                  className="care-plan-card"
                >
                  <div className="care-plan-media">
                    <img src={plan.image} alt={plan.stage} />
                    <span className="care-plan-badge">{plan.frequency}</span>
                  </div>

                  <div className="care-plan-body">
                    <h3>{plan.stage}</h3>
                    <div className="care-approved-box">
                      <strong>Approved Diet:</strong> {plan.recommended}
                    </div>
                    <div className="care-avoid-box">
                      <strong>Strictly Avoid:</strong> {plan.avoid}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* STRICTLY PROHIBITED FOODS */}
        <section className="care-section-card care-card-danger">
          <div className="care-section-head danger-head">
            <div>
              <span className="care-danger-pill">TOXICITY WARNING</span>
              <h2 className="care-danger-title">
                Strictly Prohibited Foods (Toxic for Dogs)
              </h2>
              <p>
                Click any card below to view symptoms and first-aid guidance.
              </p>
            </div>
            <span className="care-click-chip">Click Card for Details</span>
          </div>

          <div className="care-toxic-grid">
            {toxicFoods.map((item) => (
              <article
                key={item.name}
                onClick={() => setActiveToxicFood(item)}
                className="care-toxic-card"
              >
                <div>
                  <div className="care-toxic-media">
                    <img src={item.image} alt={item.name} />
                    <span className="care-risk-badge">{item.risk}</span>
                  </div>

                  <div className="care-toxic-body">
                    <h3>{item.name}</h3>
                    <p>{item.reason}</p>
                  </div>
                </div>

                <div className="care-toxic-footer">
                  <span>View Symptoms &amp; First-Aid</span>
                  <span>→</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STAFF ROSTER */}
        {staff.length > 0 && (
          <section className="care-section-card care-card-amber">
            <span className="care-sub-pill">DUTY ROSTER</span>
            <h2 className="care-staff-title">
              Sanctuary Veterinary Doctors &amp; Caretakers
            </h2>
            <p className="care-staff-sub">
              Click any team member to inspect shift and department details.
            </p>

            <div className="care-staff-grid">
              {staff.map((member) => (
                <article
                  key={member._id}
                  onClick={() => setActiveStaffMember(member)}
                  className="care-staff-card"
                >
                  <div className="care-staff-top">
                    <span
                      className={`care-role-tag ${
                        member.role === "Vet Doctor" ? "is-vet" : "is-care"
                      }`}
                    >
                      {member.role}
                    </span>
                    <span
                      className={`care-duty-status ${
                        member.status === "On Duty" ? "is-on" : "is-off"
                      }`}
                    >
                      ● {member.status}
                    </span>
                  </div>

                  <h3>{member.name}</h3>
                  <p>{member.specialization}</p>
                  <div className="care-staff-shift">
                    {member.shift} • View Details →
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* TOXIC FOOD MODAL */}
      {activeToxicFood && (
        <div
          onClick={() => setActiveToxicFood(null)}
          className="care-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="care-modal-box care-modal-wide"
          >
            <div className="care-modal-head danger">
              <strong>Toxicity &amp; First-Aid Guide</strong>
              <button
                type="button"
                onClick={() => setActiveToxicFood(null)}
                className="care-modal-close"
              >
                ✕
              </button>
            </div>

            <div className="care-modal-body">
              <div className="care-toxic-modal-top">
                <img src={activeToxicFood.image} alt={activeToxicFood.name} />
                <div>
                  <span className="care-modal-risk">{activeToxicFood.risk}</span>
                  <h3>{activeToxicFood.name}</h3>
                  <p>{activeToxicFood.reason}</p>
                </div>
              </div>

              <div className="care-modal-symptoms">
                <strong>Symptoms to Watch For:</strong>
                <span>{activeToxicFood.symptoms}</span>
              </div>

              <div className="care-modal-aid">
                <strong>Immediate Care Guidance:</strong>
                <span>{activeToxicFood.firstAid}</span>
              </div>

              <div className="care-modal-actions">
                <Link to="/rescue" className="care-modal-btn-red">
                  Rescue Form
                </Link>
                <a href="tel:+918140189202" className="care-modal-btn-dark">
                  Call +91 81401 89202
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAFF MODAL */}
      {activeStaffMember && (
        <div
          onClick={() => setActiveStaffMember(null)}
          className="care-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="care-modal-box care-modal-narrow"
          >
            <div className="care-modal-head dark">
              <strong>Sanctuary Duty Roster Profile</strong>
              <button
                type="button"
                onClick={() => setActiveStaffMember(null)}
                className="care-modal-close"
              >
                ✕
              </button>
            </div>

            <div className="care-modal-body">
              <span className="care-modal-role-pill">
                {activeStaffMember.role} • {activeStaffMember.status}
              </span>
              <h3 className="care-staff-modal-name">{activeStaffMember.name}</h3>
              <p className="care-staff-modal-dept">
                <strong>Department:</strong> {activeStaffMember.specialization}
              </p>

              <div className="care-staff-modal-meta">
                <div>
                  <strong>Duty Shift:</strong> {activeStaffMember.shift}
                </div>
                <div>
                  <strong>Location:</strong> DogCanine Sanctuary, Surat
                </div>
              </div>

              <Link to="/contact" className="care-modal-btn-navy">
                Contact Sanctuary
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Care;