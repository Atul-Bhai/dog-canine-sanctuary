import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const DEFAULT_DOG_IMAGE =
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80";

function AdminDashboard() {
  const navigate = useNavigate();
  const [tabHistory, setTabHistory] = useState(["overview"]);
  const activeTab = tabHistory[tabHistory.length - 1];
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const goToTab = (nextTab) => {
    setTabHistory((prev) =>
      prev[prev.length - 1] === nextTab ? prev : [...prev, nextTab]
    );
  };

  const handleStepBack = () => {
    if (tabHistory.length > 1) {
      setTabHistory((prev) => prev.slice(0, -1));
    } else {
      navigate(-1);
    }
  };

  const [dogs, setDogs] = useState([]);
  const [staff, setStaff] = useState([]);
  const [adoptions, setAdoptions] = useState([]);
  const [rescues, setRescues] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);
  const [imageError, setImageError] = useState("");

  const [newDog, setNewDog] = useState({
    name: "",
    breed: "",
    age: "",
    gender: "Male",
    description:
      "Healthy, friendly, and vaccinated sanctuary dog ready for a loving home.",
    assignedDoctor: "Dr. Aarav Sharma (Chief Vet)",
    assignedCaretaker: "Ramesh Kumar (Kennel Boy)",
    dietPlan:
      "Morning: Boiled Eggs & Kibble | Evening: Boiled Chicken, Rice & Pumpkin",
    status: "Available",
    image: "",
  });

  const [newStaff, setNewStaff] = useState({
    name: "",
    role: "Vet Doctor",
    specialization: "",
    phone: "",
    shift: "Morning (7 AM - 3 PM)",
    status: "On Duty",
  });

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem("token") || localStorage.getItem("adminToken") || "";
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchAllData = async () => {
    setLoading(true);
    const headers = getAuthHeaders();
    try {
      const [
        dogsRes,
        staffRes,
        adoptRes,
        rescueRes,
        volRes,
        donRes,
        contactRes,
        usersRes,
      ] = await Promise.all([
        fetch(`${API_URL}/api/dogs`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/staff`)
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/adoption`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/rescue`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/volunteer`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/donation`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/contact`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
        fetch(`${API_URL}/api/admin/users`, { headers })
          .then((r) => r.json())
          .catch(() => ({})),
      ]);

      if (dogsRes.dogs) setDogs(dogsRes.dogs);
      if (staffRes.staff) setStaff(staffRes.staff);
      if (adoptRes.applications) setAdoptions(adoptRes.applications);
      if (rescueRes.rescues) setRescues(rescueRes.rescues);
      if (volRes.applications) setVolunteers(volRes.applications);
      if (donRes.donations) setDonations(donRes.donations);
      if (contactRes.messages) setContacts(contactRes.messages);
      if (usersRes.users) setUsers(usersRes.users);
    } catch (err) {
      console.error("Admin fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const handleDogImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file (JPG, PNG, WEBP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image size 2MB se kam rakhein.");
      return;
    }

    setImageError("");
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewDog((prev) => ({
        ...prev,
        image: typeof reader.result === "string" ? reader.result : "",
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddDog = async (e) => {
    e.preventDefault();
    if (!newDog.name || !newDog.breed || !newDog.age || imageError) return;
    try {
      const res = await fetch(`${API_URL}/api/dogs`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...newDog,
          image: newDog.image || DEFAULT_DOG_IMAGE,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setImageError("");
        setNewDog({
          name: "",
          breed: "",
          age: "",
          gender: "Male",
          description:
            "Healthy, friendly, and vaccinated sanctuary dog ready for a loving home.",
          assignedDoctor: "Dr. Aarav Sharma (Chief Vet)",
          assignedCaretaker: "Ramesh Kumar (Kennel Boy)",
          dietPlan:
            "Morning: Boiled Eggs & Kibble | Evening: Boiled Chicken, Rice & Pumpkin",
          status: "Available",
          image: "",
        });
        fetchAllData();
      }
    } catch {}
  };

  const handleDeleteDog = async (id) => {
    try {
      await fetch(`${API_URL}/api/dogs/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      fetchAllData();
    } catch {}
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.specialization || !newStaff.phone) return;
    try {
      const res = await fetch(`${API_URL}/api/staff`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(newStaff),
      });
      const data = await res.json();
      if (data.success) {
        setNewStaff({
          name: "",
          role: "Vet Doctor",
          specialization: "",
          phone: "",
          shift: "Morning (7 AM - 3 PM)",
          status: "On Duty",
        });
        fetchAllData();
      }
    } catch {}
  };

  const handleDeleteStaff = async (id) => {
    try {
      await fetch(`${API_URL}/api/staff/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      fetchAllData();
    } catch {}
  };

  const handleAdoptionStatus = async (id, status) => {
    setAdoptions((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await fetch(`${API_URL}/api/adoption/${id}/status`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });
      fetchAllData();
    } catch {}
  };

  const handleDeleteAdoption = async (id) => {
    try {
      await fetch(`${API_URL}/api/adoption/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      fetchAllData();
    } catch {}
  };

  const handleVolunteerStatus = async (id, status) => {
    setVolunteers((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await fetch(`${API_URL}/api/volunteer/${id}/status`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });
      fetchAllData();
    } catch {}
  };

  const handleDeleteVolunteer = async (id) => {
    try {
      await fetch(`${API_URL}/api/volunteer/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      fetchAllData();
    } catch {}
  };

  const handleRescueStatus = async (id, status) => {
    setRescues((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await fetch(`${API_URL}/api/rescue/${id}/status`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });
      fetchAllData();
    } catch {}
  };

  const handleDeleteMessage = async (id) => {
    try {
      await fetch(`${API_URL}/api/contact/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      fetchAllData();
    } catch {}
  };

  const totalDonations = donations.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );
  const onDutyStaff = staff.filter((s) => s.status === "On Duty").length;
  const activeAlerts =
    rescues.filter((r) => r.status !== "Rescued").length +
    adoptions.filter((a) => a.status === "Pending").length;

  const sidebarItems = [
    { id: "overview", label: "Executive Overview", icon: "📊" },
    { id: "diet", label: "Diet & Medical", icon: "🩺", count: dogs.length },
    { id: "staff", label: "Doctors & Staff", icon: "👨‍⚕️", count: staff.length },
    { id: "dogs", label: "Sanctuary Dogs", icon: "🐶", count: dogs.length },
    { id: "adoptions", label: "Adoptions", icon: "🏠", count: adoptions.length },
    { id: "rescues", label: "Rescue Alerts", icon: "🚑", count: rescues.length },
    { id: "volunteers", label: "Volunteers", icon: "🤝", count: volunteers.length },
    { id: "inbox", label: "Inbox", icon: "✉️", count: contacts.length },
    { id: "donations", label: "Donations", icon: "💰", count: donations.length },
    { id: "users", label: "Users", icon: "👥", count: users.length },
  ];

  const q = searchTerm.trim().toLowerCase();

  const filteredDogs = dogs.filter(
    (d) =>
      !q ||
      String(d.name || "").toLowerCase().includes(q) ||
      String(d.breed || "").toLowerCase().includes(q) ||
      String(d.age || "").toLowerCase().includes(q) ||
      String(d.dietPlan || d.diet || "").toLowerCase().includes(q)
  );

  const getDogCategory = (dog) => {
    const combined = `${dog.medicalStatus || ""} ${dog.status || ""} ${
      dog.dietPlan || dog.diet || ""
    } ${dog.description || ""}`.toLowerCase();

    if (
      combined.includes("recovery") ||
      combined.includes("injured") ||
      combined.includes("sick") ||
      combined.includes("treatment")
    ) {
      return "Recovery";
    }

    const ageText = String(dog.age || "").toLowerCase();
    if (ageText.includes("month") || ageText.includes("puppy")) {
      return "Puppy";
    }

    return "Adult";
  };

  const dogCategories = [
    {
      key: "Puppy",
      title: "Puppies & Young Dogs",
      badge: "PUPPY CARE",
      tone: "amber",
      items: filteredDogs.filter((d) => getDogCategory(d) === "Puppy"),
    },
    {
      key: "Adult",
      title: "Adult Sanctuary Dogs",
      badge: "REGULAR DIET",
      tone: "navy",
      items: filteredDogs.filter((d) => getDogCategory(d) === "Adult"),
    },
    {
      key: "Recovery",
      title: "Recovery & Special Care",
      badge: "VET MONITORED",
      tone: "green",
      items: filteredDogs.filter((d) => getDogCategory(d) === "Recovery"),
    },
  ];

  const renderDogRow = (dog) => (
    <div
      key={dog._id || dog.name}
      onClick={() => goToTab("diet")}
      className="admin-row-card is-clickable"
    >
      <div className="admin-row-main">
        <div className="admin-row-title">
          🐶 {dog.name} ({dog.breed} • {dog.age || "Age N/A"})
        </div>
        <div className="admin-row-sub">Diet: {dog.dietPlan || dog.diet}</div>
        <div className="admin-row-meta">
          🩺 {dog.assignedDoctor || dog.doctor} • 🧹{" "}
          {dog.assignedCaretaker || dog.caretaker}
        </div>
      </div>
      <span className="admin-badge-green">
        {dog.feedingStatus || "Fed Today"}
      </span>
    </div>
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <div className="admin-brand">
            <img
              src="/logo.jpeg"
              alt="DogCanine Sanctuary"
              className="admin-brand-logo"
            />
            <div>
              <div className="admin-brand-name">DogCanine</div>
              <div className="admin-brand-sub">SANCTUARY ERP • SURAT</div>
            </div>
          </div>

          <nav className="admin-nav-list" aria-label="Admin Sections">
            {sidebarItems.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => goToTab(tab.id)}
                  className={`admin-nav-btn ${active ? "is-active" : ""}`}
                >
                  <span>
                    {tab.icon} {tab.label}
                  </span>
                  {typeof tab.count === "number" && (
                    <span className="admin-nav-count">{tab.count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-public-link">
            🌐 View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="admin-logout-btn"
          >
            Logout Admin
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              onClick={handleStepBack}
              className="admin-back-btn"
            >
              ← Back
            </button>
            <h1>Sanctuary Operations Control Center</h1>
          </div>

          <div className="admin-topbar-right">
            <input
              type="text"
              placeholder="🔍 Search dogs, staff, donors, rescues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-search-input"
            />
            <span className="admin-online-pill">● Online</span>
            <button
              type="button"
              onClick={fetchAllData}
              className="admin-sync-btn"
            >
              {loading ? "Syncing..." : "↻ Sync"}
            </button>
          </div>
        </header>

        <div className="admin-workspace">
          {activeTab === "overview" && (
            <>
              <div className="admin-kpi-grid">
                <div
                  onClick={() => goToTab("donations")}
                  className="admin-kpi-card tone-green"
                >
                  <div className="admin-kpi-top">
                    <span>TOTAL DONATIONS</span>
                    <span className="link-hint">View →</span>
                  </div>
                  <div className="admin-kpi-val">₹{totalDonations}</div>
                  <div className="admin-kpi-sub green">
                    {donations.length} verified UPI contributions
                  </div>
                </div>

                <div
                  onClick={() => goToTab("dogs")}
                  className="admin-kpi-card tone-navy"
                >
                  <div className="admin-kpi-top">
                    <span>SANCTUARY DOGS</span>
                    <span className="link-hint">Manage →</span>
                  </div>
                  <div className="admin-kpi-val">{dogs.length} Dogs</div>
                  <div className="admin-kpi-sub navy">
                    {dogs.length} fed today • active care
                  </div>
                </div>

                <div
                  onClick={() => goToTab("staff")}
                  className="admin-kpi-card tone-amber"
                >
                  <div className="admin-kpi-top">
                    <span>DOCTORS &amp; STAFF</span>
                    <span className="link-hint">Staff →</span>
                  </div>
                  <div className="admin-kpi-val">
                    {onDutyStaff}/{staff.length}
                  </div>
                  <div className="admin-kpi-sub amber">
                    Staff currently On Duty
                  </div>
                </div>

                <div
                  onClick={() => goToTab("rescues")}
                  className="admin-kpi-card tone-red"
                >
                  <div className="admin-kpi-top">
                    <span>ALERTS &amp; ADOPTIONS</span>
                    <span className="link-hint">Alerts →</span>
                  </div>
                  <div className="admin-kpi-val">{activeAlerts}</div>
                  <div className="admin-kpi-sub red">
                    {rescues.length} rescue alerts • {adoptions.length} adoptions
                  </div>
                </div>
              </div>

              <div className="admin-overview-split">
                <div className="admin-box">
                  <div className="admin-box-head">
                    <h3>🥣 Today&apos;s Dog Feeding &amp; Medical Tracker</h3>
                    <button
                      type="button"
                      onClick={() => goToTab("diet")}
                      className="admin-text-link"
                    >
                      Open Full Chart →
                    </button>
                  </div>

                  <div className="admin-category-groups">
                    {dogCategories.map((group) => (
                      <div
                        key={group.key}
                        className={`admin-category-group tone-${group.tone}`}
                      >
                        <div className="admin-category-head">
                          <strong>{group.title}</strong>
                          <span className="admin-category-pill">
                            {group.badge} • {group.items.length}
                          </span>
                        </div>

                        {group.items.length === 0 ? (
                          <div className="admin-category-empty">
                            No dogs in this category right now.
                          </div>
                        ) : (
                          <div className="admin-stack-sm">
                            {group.items.map(renderDogRow)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="admin-safety-box">
                  <h3>⚠️ Sanctuary Feeding Safety Rules</h3>
                  <p>
                    Caretakers must strictly verify each dog&apos;s diet before
                    serving:
                  </p>
                  <ul>
                    <li>
                      🚫 NEVER feed Chocolate, Grapes, Raisins, or Xylitol
                      sweets.
                    </li>
                    <li>
                      🚫 NEVER feed Onion, Garlic, or spicy/oily human
                      leftovers.
                    </li>
                    <li>
                      🚫 NEVER give cooked chicken bones (splinter hazard).
                    </li>
                    <li className="safe-item">
                      ✅ Always serve fresh boiled water &amp; prescribed vet
                      supplements.
                    </li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {activeTab === "diet" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                🩺 Master Veterinary Diet &amp; Medical Log ({filteredDogs.length})
              </h3>
              <div className="admin-category-groups">
                {dogCategories.map((group) => (
                  <div
                    key={group.key}
                    className={`admin-category-group tone-${group.tone}`}
                  >
                    <div className="admin-category-head">
                      <strong>{group.title}</strong>
                      <span className="admin-category-pill">
                        {group.badge} • {group.items.length}
                      </span>
                    </div>

                    {group.items.length === 0 ? (
                      <div className="admin-category-empty">
                        No records in this category.
                      </div>
                    ) : (
                      <div className="admin-stack-sm">
                        {group.items.map((dog) => (
                          <div key={dog._id || dog.name} className="admin-row-card">
                            <div className="admin-row-main">
                              <strong className="admin-row-title">
                                {dog.name} • {dog.breed} ({dog.age})
                              </strong>
                              <div className="admin-row-sub">
                                <strong>Meal Chart:</strong>{" "}
                                {dog.dietPlan || dog.diet}
                              </div>
                              <div className="admin-row-meta">
                                <strong>Vet:</strong>{" "}
                                {dog.assignedDoctor || dog.doctor} |{" "}
                                <strong>Caretaker:</strong>{" "}
                                {dog.assignedCaretaker || dog.caretaker}
                              </div>
                            </div>
                            <span className="admin-badge-slate">
                              {dog.medicalStatus || dog.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "staff" && (
            <div className="admin-stack-lg">
              <div className="admin-box">
                <h3 className="admin-box-title">
                  ➕ Hire / Register New Staff Member
                </h3>
                <form onSubmit={handleAddStaff} className="admin-form-grid">
                  <input
                    placeholder="Full Name *"
                    value={newStaff.name}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, name: e.target.value })
                    }
                    className="admin-input"
                  />
                  <select
                    value={newStaff.role}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, role: e.target.value })
                    }
                    className="admin-input"
                  >
                    <option value="Vet Doctor">🩺 Vet Doctor</option>
                    <option value="Kennel Caretaker">
                      🧹 Kennel Caretaker
                    </option>
                    <option value="Rescue Driver">🚑 Rescue Driver</option>
                    <option value="Pharmacy & Diet">
                      💊 Pharmacy &amp; Diet
                    </option>
                  </select>
                  <input
                    placeholder="Specialization / Duty *"
                    value={newStaff.specialization}
                    onChange={(e) =>
                      setNewStaff({
                        ...newStaff,
                        specialization: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Phone Number *"
                    value={newStaff.phone}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, phone: e.target.value })
                    }
                    className="admin-input"
                  />
                  <select
                    value={newStaff.shift}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, shift: e.target.value })
                    }
                    className="admin-input"
                  >
                    <option value="Morning (7 AM - 3 PM)">
                      Morning (7 AM - 3 PM)
                    </option>
                    <option value="Evening (3 PM - 11 PM)">
                      Evening (3 PM - 11 PM)
                    </option>
                    <option value="Night Emergency">Night Emergency</option>
                  </select>
                  <button type="submit" className="admin-primary-btn">
                    + Add to Staff
                  </button>
                </form>
              </div>

              <div className="admin-box">
                <h3 className="admin-box-title">
                  👨‍⚕️ Veterinary Doctors &amp; Kennel Staff ({staff.length})
                </h3>
                <div className="admin-stack-sm">
                  {staff.map((m) => (
                    <div key={m._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong className="admin-row-title">{m.name}</strong>{" "}
                        <span className="admin-badge-amber">{m.role}</span>
                        <div className="admin-row-sub">
                          {m.specialization} • {m.shift} • 📞 {m.phone}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteStaff(m._id)}
                        className="admin-danger-btn"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "dogs" && (
            <div className="admin-stack-lg">
              <div className="admin-box">
                <h3 className="admin-box-title">
                  🐶 Add &amp; Manage Sanctuary Dogs
                </h3>
                <form onSubmit={handleAddDog} className="admin-form-grid">
                  <input
                    placeholder="Dog Name *"
                    value={newDog.name}
                    onChange={(e) =>
                      setNewDog({ ...newDog, name: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Breed *"
                    value={newDog.breed}
                    onChange={(e) =>
                      setNewDog({ ...newDog, breed: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Age (e.g. 2 Years) *"
                    value={newDog.age}
                    onChange={(e) =>
                      setNewDog({ ...newDog, age: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Assigned Vet Doctor"
                    value={newDog.assignedDoctor}
                    onChange={(e) =>
                      setNewDog({ ...newDog, assignedDoctor: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Assigned Caretaker"
                    value={newDog.assignedCaretaker}
                    onChange={(e) =>
                      setNewDog({
                        ...newDog,
                        assignedCaretaker: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                  <input
                    placeholder="Diet Plan"
                    value={newDog.dietPlan}
                    onChange={(e) =>
                      setNewDog({ ...newDog, dietPlan: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleDogImageUpload}
                    className="admin-input"
                  />
                  <button type="submit" className="admin-primary-btn">
                    + Add Dog to Sanctuary
                  </button>
                </form>

                {imageError && (
                  <div className="admin-row-alert" style={{ marginTop: 8 }}>
                    {imageError}
                  </div>
                )}

                {newDog.image && (
                  <div style={{ marginTop: 10 }}>
                    <img
                      src={newDog.image}
                      alt="Selected dog preview"
                      style={{
                        width: 96,
                        height: 96,
                        objectFit: "cover",
                        borderRadius: 8,
                        border: "1px solid #cbd5e1",
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="admin-box">
                <div className="admin-stack-sm">
                  {dogs.map((dog) => (
                    <div key={dog._id} className="admin-row-card">
                      <div className="admin-row-title">
                        <strong>{dog.name}</strong> ({dog.breed} • {dog.age}) —{" "}
                        <span className="admin-status-green">{dog.status}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteDog(dog._id)}
                        className="admin-danger-btn"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "adoptions" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                🏠 Adoption Applications ({adoptions.length})
              </h3>
              {adoptions.length === 0 ? (
                <p className="admin-empty-text">
                  No adoption requests submitted yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {adoptions.map((a) => (
                    <div key={a._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{a.name}</strong> ({a.phone} • {a.email}) —
                        Wants to adopt: <strong>{a.dog}</strong>
                        <div className="admin-row-sub">{a.message}</div>
                      </div>
                      <div className="admin-action-inline">
                        <span className="admin-status-navy">{a.status}</span>
                        <button
                          type="button"
                          onClick={() => handleAdoptionStatus(a._id, "Pending")}
                          className={`admin-pending-btn ${
                            a.status === "Pending" ? "is-active" : ""
                          }`}
                        >
                          {a.status === "Pending" ? "Pending ✓" : "Pending"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdoptionStatus(a._id, "Approved")}
                          className={`admin-approve-btn ${
                            a.status === "Approved" ? "is-active" : ""
                          }`}
                        >
                          {a.status === "Approved" ? "Approved ✓" : "Approved"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteAdoption(a._id)}
                          className="admin-danger-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "rescues" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                🚨 Emergency Rescue Reports ({rescues.length})
              </h3>
              {rescues.length === 0 ? (
                <p className="admin-empty-text">
                  No active rescue emergencies right now.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {rescues.map((r) => (
                    <div key={r._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{r.reporterName}</strong> ({r.phone}) — 📍{" "}
                        {r.location}
                        <div className="admin-row-alert">{r.condition}</div>
                      </div>
                      <div className="admin-action-inline">
                        <span className="admin-status-navy">{r.status}</span>
                        <button
                          type="button"
                          onClick={() => handleRescueStatus(r._id, "Reported")}
                          className={`admin-pending-btn ${
                            r.status !== "Rescued" ? "is-active" : ""
                          }`}
                        >
                          {r.status !== "Rescued" ? "Pending ✓" : "Pending"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRescueStatus(r._id, "Rescued")}
                          className={`admin-approve-btn ${
                            r.status === "Rescued" ? "is-active" : ""
                          }`}
                        >
                          {r.status === "Rescued" ? "Approved ✓" : "Approved"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "volunteers" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                🤝 Registered Volunteers ({volunteers.length})
              </h3>
              {volunteers.length === 0 ? (
                <p className="admin-empty-text">
                  No volunteer registrations yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {volunteers.map((v) => (
                    <div key={v._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{v.name}</strong> ({v.phone} • {v.email}) —
                        Activity: {v.activity} ({v.status})
                      </div>
                      <div className="admin-action-inline">
                        <span className="admin-status-navy">{v.status}</span>
                        <button
                          type="button"
                          onClick={() => handleVolunteerStatus(v._id, "Pending")}
                          className={`admin-pending-btn ${
                            v.status === "Pending" ? "is-active" : ""
                          }`}
                        >
                          {v.status === "Pending" ? "Pending ✓" : "Pending"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleVolunteerStatus(v._id, "Approved")
                          }
                          className={`admin-approve-btn ${
                            v.status === "Approved" ? "is-active" : ""
                          }`}
                        >
                          {v.status === "Approved" ? "Approved ✓" : "Approved"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVolunteer(v._id)}
                          className="admin-danger-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "inbox" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                ✉️ Help Desk Inquiries ({contacts.length})
              </h3>
              {contacts.length === 0 ? (
                <p className="admin-empty-text">No messages received yet.</p>
              ) : (
                <div className="admin-stack-sm">
                  {contacts.map((c) => (
                    <div key={c._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{c.name}</strong> ({c.email}): {c.message}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(c._id)}
                        className="admin-danger-btn"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "donations" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                💰 Verified Sanctuary Donations ({donations.length})
              </h3>
              {donations.length === 0 ? (
                <p className="admin-empty-text">No donations recorded yet.</p>
              ) : (
                <div className="admin-stack-sm">
                  {donations.map((d) => (
                    <div key={d._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{d.donorName}</strong> ({d.paymentMethod}) •{" "}
                        <span className="admin-status-navy">
                          {d.transactionId}
                        </span>
                        <div className="admin-row-sub">{d.email}</div>
                      </div>
                      <strong className="admin-donation-amt">₹{d.amount}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "users" && (
            <div className="admin-box">
              <h3 className="admin-box-title">
                👥 Registered Portal Accounts ({users.length})
              </h3>
              {users.length === 0 ? (
                <p className="admin-empty-text">
                  No registered users found yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {users.map((u) => (
                    <div key={u._id} className="admin-row-card">
                      <div className="admin-row-main">
                        <strong>{u.name}</strong> ({u.email})
                      </div>
                      <span
                        className={`admin-role-badge ${
                          u.role === "admin" ? "is-admin" : ""
                        }`}
                      >
                        {u.role}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;