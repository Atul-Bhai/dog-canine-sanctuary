import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const DEFAULT_DOG_IMAGE =
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80";

const DOG_STATUSES = ["Available", "Adopted", "Under Treatment"];
const STAFF_STATUSES = ["On Duty", "On Leave", "Emergency"];

function AdminDashboard() {
  const navigate = useNavigate();
  const [tabHistory, setTabHistory] = useState(["overview"]);
  const activeTab = tabHistory[tabHistory.length - 1];
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const goToTab = (nextTab) => {
    setStatusFilter("All");
    setTabHistory((prev) =>
      prev[prev.length - 1] === nextTab ? prev : [...prev, nextTab]
    );
  };

  const handleStepBack = () => {
    setStatusFilter("All");
    if (tabHistory.length > 1) {
      setTabHistory((prev) => prev.slice(0, -1));
    } else {
      navigate(-1);
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? "" : curr));
    }, 2800);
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
  const [editingDog, setEditingDog] = useState(null);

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
    medicalStatus: "Healthy & Vaccinated",
    feedingStatus: "Fed Today",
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
          medicalStatus: "Healthy & Vaccinated",
          feedingStatus: "Fed Today",
          status: "Available",
          image: "",
        });
        showToast("Dog added to sanctuary");
        fetchAllData();
      }
    } catch {}
  };

  const handleDogStatusChange = async (dog, nextStatus) => {
    setDogs((prev) =>
      prev.map((d) => (d._id === dog._id ? { ...d, status: nextStatus } : d))
    );
    try {
      await fetch(`${API_URL}/api/dogs/${dog._id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status: nextStatus }),
      });
      showToast(`${dog.name} status: ${nextStatus}`);
    } catch {}
  };

  const handleFeedingToggle = async (dog) => {
    const nextFeeding =
      dog.feedingStatus === "Fed Today" ? "Pending Meal" : "Fed Today";
    setDogs((prev) =>
      prev.map((d) =>
        d._id === dog._id ? { ...d, feedingStatus: nextFeeding } : d
      )
    );
    try {
      await fetch(`${API_URL}/api/dogs/${dog._id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ feedingStatus: nextFeeding }),
      });
      showToast(`${dog.name}: ${nextFeeding}`);
    } catch {}
  };

  const handleSaveDogEdit = async (e) => {
    e.preventDefault();
    if (!editingDog?._id) return;
    const payload = {
      name: editingDog.name,
      breed: editingDog.breed,
      age: editingDog.age,
      status: editingDog.status || "Available",
      medicalStatus: editingDog.medicalStatus || "Healthy & Vaccinated",
      feedingStatus: editingDog.feedingStatus || "Fed Today",
      dietPlan: editingDog.dietPlan || "",
      assignedDoctor: editingDog.assignedDoctor || "",
      assignedCaretaker: editingDog.assignedCaretaker || "",
    };

    setDogs((prev) =>
      prev.map((d) => (d._id === editingDog._id ? { ...d, ...payload } : d))
    );
    setEditingDog(null);

    try {
      await fetch(`${API_URL}/api/dogs/${editingDog._id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      showToast("Dog details updated");
      fetchAllData();
    } catch {}
  };

  const handleDeleteDog = async (id, name) => {
    if (!window.confirm(`Delete ${name || "this dog"} from sanctuary?`)) return;
    try {
      await fetch(`${API_URL}/api/dogs/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      showToast("Dog removed");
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
        showToast("Staff member added");
        fetchAllData();
      }
    } catch {}
  };

  const handleStaffStatusToggle = async (member) => {
    const idx = STAFF_STATUSES.indexOf(member.status || "On Duty");
    const nextStatus = STAFF_STATUSES[(idx + 1) % STAFF_STATUSES.length];
    setStaff((prev) =>
      prev.map((m) => (m._id === member._id ? { ...m, status: nextStatus } : m))
    );
    try {
      await fetch(`${API_URL}/api/staff/${member._id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status: nextStatus }),
      });
      showToast(`${member.name}: ${nextStatus}`);
    } catch {}
  };

  const handleDeleteStaff = async (id, name) => {
    if (!window.confirm(`Remove ${name || "staff member"}?`)) return;
    try {
      await fetch(`${API_URL}/api/staff/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      showToast("Staff removed");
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
      showToast(`Adoption marked ${status}`);
      fetchAllData();
    } catch {}
  };

  const handleDeleteAdoption = async (id) => {
    if (!window.confirm("Delete this adoption application?")) return;
    try {
      await fetch(`${API_URL}/api/adoption/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      showToast("Application deleted");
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
      showToast(`Volunteer marked ${status}`);
      fetchAllData();
    } catch {}
  };

  const handleDeleteVolunteer = async (id) => {
    if (!window.confirm("Remove this volunteer record?")) return;
    try {
      await fetch(`${API_URL}/api/volunteer/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      showToast("Volunteer removed");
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
      showToast(`Rescue marked ${status}`);
      fetchAllData();
    } catch {}
  };

  const handleInboxStatus = async (id, status) => {
    setContacts((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await fetch(`${API_URL}/api/contact/${id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
      });
      showToast(`Inquiry marked ${status}`);
    } catch {}
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await fetch(`${API_URL}/api/contact/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      showToast("Message deleted");
      fetchAllData();
    } catch {}
  };

  const handleUserRoleToggle = async (u) => {
    const nextRole = u.role === "admin" ? "user" : "admin";
    setUsers((prev) =>
      prev.map((item) => (item._id === u._id ? { ...item, role: nextRole } : item))
    );
    try {
      await fetch(`${API_URL}/api/admin/users/${u._id}/role`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ role: nextRole }),
      });
      showToast(`${u.name} role: ${nextRole}`);
    } catch {}
  };

  const handleExportDonationsCsv = () => {
    if (!donations.length) return;
    const rows = [
      ["Donor Name", "Email", "Payment Method", "Transaction ID", "Amount (INR)"],
      ...donations.map((d) => [
        d.donorName || "",
        d.email || "",
        d.paymentMethod || "",
        d.transactionId || "",
        d.amount || 0,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dogcanine-donations.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Donations CSV exported");
  };

  const totalDonations = donations.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );
  const onDutyStaff = staff.filter(
    (s) => (s.status || "On Duty") === "On Duty"
  ).length;
  const onLeaveStaff = staff.filter((s) => s.status === "On Leave").length;
  const emergencyStaff = staff.filter((s) => s.status === "Emergency").length;

  const availableDogsCount = dogs.filter(
    (d) => (d.status || "Available") === "Available"
  ).length;
  const adoptedDogsCount = dogs.filter((d) => d.status === "Adopted").length;
  const treatmentDogsCount = dogs.filter(
    (d) => d.status === "Under Treatment"
  ).length;

  const fedTodayCount = dogs.filter(
    (d) => (d.feedingStatus || "Fed Today") === "Fed Today"
  ).length;
  const pendingMealCount = Math.max(dogs.length - fedTodayCount, 0);

  const pendingAdoptionsCount = adoptions.filter(
    (a) => (a.status || "Pending") === "Pending"
  ).length;
  const approvedAdoptionsCount = adoptions.filter(
    (a) => a.status === "Approved"
  ).length;
  const rejectedAdoptionsCount = adoptions.filter(
    (a) => a.status === "Rejected"
  ).length;

  const openRescuesCount = rescues.filter((r) => r.status !== "Rescued").length;
  const rescuedCount = rescues.filter((r) => r.status === "Rescued").length;

  const pendingVolunteersCount = volunteers.filter(
    (v) => (v.status || "Pending") === "Pending"
  ).length;
  const approvedVolunteersCount = volunteers.filter(
    (v) => v.status === "Approved"
  ).length;

  const unreadContactsCount = contacts.filter(
    (c) => (c.status || "Unread") === "Unread"
  ).length;
  const resolvedContactsCount = contacts.filter(
    (c) => c.status === "Resolved"
  ).length;

  const adminUsersCount = users.filter((u) => u.role === "admin").length;
  const regularUsersCount = users.filter((u) => u.role !== "admin").length;

  const activeAlerts = openRescuesCount + pendingAdoptionsCount;

  const renderSectionStatusBar = (title, pills, onQuickJump) => (
    <div className="admin-section-status-bar">
      <strong>{title}</strong>
      <div className="admin-status-pills-group" role="group" aria-label={title}>
        <button
          type="button"
          onClick={() => setStatusFilter("All")}
          className={`admin-status-chip is-navy ${
            statusFilter === "All" ? "is-active" : ""
          }`}
        >
          All
        </button>
        {pills.map((pill) => {
          const filterKey = pill.filterValue || pill.label;
          const isSelected = statusFilter === filterKey;
          return (
            <button
              key={pill.label}
              type="button"
              onClick={() => {
                if (typeof pill.onClick === "function") {
                  pill.onClick();
                  return;
                }
                if (typeof onQuickJump === "function") {
                  onQuickJump(filterKey);
                  return;
                }
                setStatusFilter((prev) =>
                  prev === filterKey ? "All" : filterKey
                );
              }}
              className={`admin-status-chip is-${pill.tone || "navy"} ${
                isSelected ? "is-active" : ""
              }`}
            >
              {pill.label}: <strong>{pill.value}</strong>
            </button>
          );
        })}
      </div>
    </div>
  );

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

  const renderDogRow = (dog) => {
    const feedStatus = dog.feedingStatus || "Fed Today";
    return (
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
        <span
          className={
            feedStatus === "Fed Today" ? "admin-badge-green" : "admin-badge-amber"
          }
        >
          {feedStatus}
        </span>
      </div>
    );
  };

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
            <div className="admin-search-wrap">
              <input
                type="text"
                placeholder="🔍 Search dogs, staff, donors, rescues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="admin-search-clear"
                >
                  ×
                </button>
              )}
            </div>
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

        {toastMsg && <div className="admin-toast-banner">✓ {toastMsg}</div>}

        <div className="admin-workspace">
          {activeTab === "overview" && (
            <>
              {renderSectionStatusBar("Live Sanctuary Status", [
                {
                  label: "Available Dogs",
                  value: availableDogsCount,
                  tone: "green",
                  onClick: () => goToTab("dogs"),
                },
                {
                  label: "On Duty Staff",
                  value: `${onDutyStaff}/${staff.length}`,
                  tone: "navy",
                  onClick: () => goToTab("staff"),
                },
                {
                  label: "Open Alerts",
                  value: activeAlerts,
                  tone: "red",
                  onClick: () => goToTab("rescues"),
                },
                {
                  label: "Fed Today",
                  value: `${fedTodayCount}/${dogs.length}`,
                  tone: "amber",
                  onClick: () => goToTab("diet"),
                },
                {
                  label: "Donations",
                  value: `₹${totalDonations}`,
                  tone: "green",
                  onClick: () => goToTab("donations"),
                },
              ])}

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
                    {availableDogsCount} available • active care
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
              {renderSectionStatusBar("Feeding & Medical Status", [
                {
                  label: "Fed Today",
                  filterValue: "Fed Today",
                  value: fedTodayCount,
                  tone: "green",
                },
                {
                  label: "Pending Meal",
                  filterValue: "Pending Meal",
                  value: pendingMealCount,
                  tone: "amber",
                },
                {
                  label: "Total Dogs",
                  filterValue: "All",
                  value: dogs.length,
                  tone: "navy",
                },
              ])}

              <h3 className="admin-box-title">
                🩺 Master Veterinary Diet &amp; Medical Log ({filteredDogs.length})
              </h3>
              <div className="admin-category-groups">
                {dogCategories.map((group) => {
                  const visibleItems = group.items.filter(
                    (dog) =>
                      statusFilter === "All" ||
                      (dog.feedingStatus || "Fed Today") === statusFilter
                  );

                  return (
                    <div
                      key={group.key}
                      className={`admin-category-group tone-${group.tone}`}
                    >
                      <div className="admin-category-head">
                        <strong>{group.title}</strong>
                        <span className="admin-category-pill">
                          {group.badge} • {visibleItems.length}
                        </span>
                      </div>

                      {visibleItems.length === 0 ? (
                        <div className="admin-category-empty">
                          No records in this category.
                        </div>
                      ) : (
                        <div className="admin-stack-sm">
                          {visibleItems.map((dog) => (
                            <div
                              key={dog._id || dog.name}
                              className="admin-row-card"
                            >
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
                              <div className="admin-action-inline">
                                <span className="admin-badge-slate">
                                  {dog.medicalStatus || dog.status || "Healthy"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleFeedingToggle(dog)}
                                  className="admin-sync-btn"
                                >
                                  {dog.feedingStatus === "Fed Today"
                                    ? "Fed Today ✓"
                                    : "Mark Fed"}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "staff" && (
            <div className="admin-stack-lg">
              {renderSectionStatusBar("Staff Duty Status", [
                {
                  label: "On Duty",
                  filterValue: "On Duty",
                  value: onDutyStaff,
                  tone: "green",
                },
                {
                  label: "On Leave",
                  filterValue: "On Leave",
                  value: onLeaveStaff,
                  tone: "amber",
                },
                {
                  label: "Emergency",
                  filterValue: "Emergency",
                  value: emergencyStaff,
                  tone: "red",
                },
              ])}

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
                  <select
                    value={newStaff.status}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, status: e.target.value })
                    }
                    className="admin-input"
                  >
                    {STAFF_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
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
                {staff.length === 0 ? (
                  <p className="admin-empty-text">No staff members added yet.</p>
                ) : (
                  <div className="admin-stack-sm">
                    {staff
                      .filter(
                        (m) =>
                          statusFilter === "All" ||
                          (m.status || "On Duty") === statusFilter
                      )
                      .map((m) => {
                        const st = m.status || "On Duty";
                        return (
                          <div key={m._id} className="admin-row-card">
                            <div className="admin-row-main">
                              <strong className="admin-row-title">
                                {m.name}
                              </strong>{" "}
                              <span className="admin-badge-amber">
                                {m.role}
                              </span>{" "}
                              <span
                                className={
                                  st === "On Duty"
                                    ? "admin-badge-green"
                                    : "admin-badge-slate"
                                }
                              >
                                {st}
                              </span>
                              <div className="admin-row-sub">
                                {m.specialization} • {m.shift} • 📞 {m.phone}
                              </div>
                            </div>
                            <div className="admin-action-inline">
                              {m.phone && (
                                <a
                                  href={`tel:${m.phone}`}
                                  className="admin-sync-btn"
                                >
                                  Call
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleStaffStatusToggle(m)}
                                className="admin-sync-btn"
                              >
                                Toggle Status
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteStaff(m._id, m.name)}
                                className="admin-danger-btn"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "dogs" && (
            <div className="admin-stack-lg">
              {renderSectionStatusBar("Sanctuary Dogs Status", [
                {
                  label: "Available",
                  filterValue: "Available",
                  value: availableDogsCount,
                  tone: "green",
                },
                {
                  label: "Adopted",
                  filterValue: "Adopted",
                  value: adoptedDogsCount,
                  tone: "navy",
                },
                {
                  label: "Under Treatment",
                  filterValue: "Under Treatment",
                  value: treatmentDogsCount,
                  tone: "amber",
                },
              ])}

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
                  <select
                    value={newDog.status}
                    onChange={(e) =>
                      setNewDog({ ...newDog, status: e.target.value })
                    }
                    className="admin-input"
                  >
                    {DOG_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        Status: {st}
                      </option>
                    ))}
                  </select>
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
                  <img
                    src={newDog.image}
                    alt="Selected dog preview"
                    className="admin-preview-img"
                  />
                )}
              </div>

              {editingDog && (
                <div className="admin-box">
                  <h3 className="admin-box-title">
                    ✏️ Edit Dog — {editingDog.name}
                  </h3>
                  <form onSubmit={handleSaveDogEdit} className="admin-form-grid">
                    <input
                      placeholder="Dog Name"
                      value={editingDog.name || ""}
                      onChange={(e) =>
                        setEditingDog({ ...editingDog, name: e.target.value })
                      }
                      className="admin-input"
                    />
                    <input
                      placeholder="Breed"
                      value={editingDog.breed || ""}
                      onChange={(e) =>
                        setEditingDog({ ...editingDog, breed: e.target.value })
                      }
                      className="admin-input"
                    />
                    <input
                      placeholder="Age"
                      value={editingDog.age || ""}
                      onChange={(e) =>
                        setEditingDog({ ...editingDog, age: e.target.value })
                      }
                      className="admin-input"
                    />
                    <select
                      value={editingDog.status || "Available"}
                      onChange={(e) =>
                        setEditingDog({ ...editingDog, status: e.target.value })
                      }
                      className="admin-input"
                    >
                      {DOG_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <input
                      placeholder="Medical Status"
                      value={editingDog.medicalStatus || ""}
                      onChange={(e) =>
                        setEditingDog({
                          ...editingDog,
                          medicalStatus: e.target.value,
                        })
                      }
                      className="admin-input"
                    />
                    <input
                      placeholder="Diet Plan"
                      value={editingDog.dietPlan || ""}
                      onChange={(e) =>
                        setEditingDog({
                          ...editingDog,
                          dietPlan: e.target.value,
                        })
                      }
                      className="admin-input"
                    />
                    <button type="submit" className="admin-primary-btn">
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingDog(null)}
                      className="admin-sync-btn"
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              )}

              <div className="admin-box">
                <h3 className="admin-box-title">
                  Sanctuary Dog Directory ({filteredDogs.length})
                </h3>
                <div className="admin-stack-sm">
                  {filteredDogs
                    .filter(
                      (dog) =>
                        statusFilter === "All" ||
                        (dog.status || "Available") === statusFilter
                    )
                    .map((dog) => {
                      const currentStatus = dog.status || "Available";
                      return (
                        <div key={dog._id} className="admin-row-card">
                          <div className="admin-row-main">
                            <div className="admin-row-title">
                              <strong>{dog.name}</strong> ({dog.breed} •{" "}
                              {dog.age}){" "}
                              <span
                                className={
                                  currentStatus === "Available"
                                    ? "admin-badge-green"
                                    : "admin-badge-amber"
                                }
                              >
                                {currentStatus}
                              </span>
                            </div>
                            <div className="admin-row-sub">
                              🩺 {dog.assignedDoctor || "Chief Vet"} • 🧹{" "}
                              {dog.assignedCaretaker || "Kennel Boy"}
                            </div>
                          </div>
                          <div className="admin-action-inline">
                            <select
                              aria-label={`Status for ${dog.name}`}
                              value={currentStatus}
                              onChange={(e) =>
                                handleDogStatusChange(dog, e.target.value)
                              }
                              className="admin-input"
                              style={{ width: "auto", minHeight: "36px" }}
                            >
                              {DOG_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => setEditingDog({ ...dog })}
                              className="admin-sync-btn"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDog(dog._id, dog.name)}
                              className="admin-danger-btn"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "adoptions" && (
            <div className="admin-box">
              {renderSectionStatusBar("Adoption Requests Status", [
                {
                  label: "Pending",
                  filterValue: "Pending",
                  value: pendingAdoptionsCount,
                  tone: "amber",
                },
                {
                  label: "Approved",
                  filterValue: "Approved",
                  value: approvedAdoptionsCount,
                  tone: "green",
                },
                {
                  label: "Rejected",
                  filterValue: "Rejected",
                  value: rejectedAdoptionsCount,
                  tone: "red",
                },
              ])}

              <h3 className="admin-box-title">
                🏠 Adoption Applications ({adoptions.length})
              </h3>
              {adoptions.length === 0 ? (
                <p className="admin-empty-text">
                  No adoption requests submitted yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {adoptions
                    .filter(
                      (a) =>
                        statusFilter === "All" ||
                        (a.status || "Pending") === statusFilter
                    )
                    .map((a) => (
                      <div key={a._id} className="admin-row-card">
                        <div className="admin-row-main">
                          <strong>{a.name}</strong> ({a.phone} • {a.email}) —
                          Wants to adopt: <strong>{a.dog}</strong>
                          <div className="admin-row-sub">{a.message}</div>
                        </div>
                        <div className="admin-action-inline">
                          <span
                            className={
                              a.status === "Approved"
                                ? "admin-badge-green"
                                : a.status === "Rejected"
                                ? "admin-badge-slate"
                                : "admin-badge-amber"
                            }
                          >
                            {a.status || "Pending"}
                          </span>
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
                            onClick={() =>
                              handleAdoptionStatus(a._id, "Approved")
                            }
                            className={`admin-approve-btn ${
                              a.status === "Approved" ? "is-active" : ""
                            }`}
                          >
                            {a.status === "Approved" ? "Approved ✓" : "Approve"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAdoptionStatus(a._id, "Rejected")
                            }
                            className="admin-sync-btn"
                          >
                            Reject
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
              {renderSectionStatusBar("Rescue Alerts Status", [
                {
                  label: "Open / Dispatched",
                  filterValue: "Open",
                  value: openRescuesCount,
                  tone: "red",
                },
                {
                  label: "Rescued",
                  filterValue: "Rescued",
                  value: rescuedCount,
                  tone: "green",
                },
              ])}

              <h3 className="admin-box-title">
                🚨 Emergency Rescue Reports ({rescues.length})
              </h3>
              {rescues.length === 0 ? (
                <p className="admin-empty-text">
                  No active rescue emergencies right now.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {rescues
                    .filter((r) => {
                      if (statusFilter === "All") return true;
                      if (statusFilter === "Open")
                        return r.status !== "Rescued";
                      return (r.status || "Reported") === statusFilter;
                    })
                    .map((r) => (
                      <div key={r._id} className="admin-row-card">
                        <div className="admin-row-main">
                          <strong>{r.reporterName}</strong> ({r.phone}) — 📍{" "}
                          {r.location}
                          <div className="admin-row-alert">{r.condition}</div>
                        </div>
                        <div className="admin-action-inline">
                          <span
                            className={
                              r.status === "Rescued"
                                ? "admin-badge-green"
                                : "admin-badge-amber"
                            }
                          >
                            {r.status || "Reported"}
                          </span>
                          {r.phone && (
                            <a
                              href={`tel:${r.phone}`}
                              className="admin-sync-btn"
                            >
                              Call
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              handleRescueStatus(r._id, "Dispatched")
                            }
                            className="admin-sync-btn"
                          >
                            Dispatch
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRescueStatus(r._id, "Rescued")}
                            className={`admin-approve-btn ${
                              r.status === "Rescued" ? "is-active" : ""
                            }`}
                          >
                            {r.status === "Rescued"
                              ? "Rescued ✓"
                              : "Mark Rescued"}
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
              {renderSectionStatusBar("Volunteer Applications Status", [
                {
                  label: "Pending",
                  filterValue: "Pending",
                  value: pendingVolunteersCount,
                  tone: "amber",
                },
                {
                  label: "Approved",
                  filterValue: "Approved",
                  value: approvedVolunteersCount,
                  tone: "green",
                },
              ])}

              <h3 className="admin-box-title">
                🤝 Registered Volunteers ({volunteers.length})
              </h3>
              {volunteers.length === 0 ? (
                <p className="admin-empty-text">
                  No volunteer registrations yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {volunteers
                    .filter(
                      (v) =>
                        statusFilter === "All" ||
                        (v.status || "Pending") === statusFilter
                    )
                    .map((v) => (
                      <div key={v._id} className="admin-row-card">
                        <div className="admin-row-main">
                          <strong>{v.name}</strong> ({v.phone} • {v.email}) —
                          Activity: <strong>{v.activity}</strong>
                        </div>
                        <div className="admin-action-inline">
                          <span
                            className={
                              v.status === "Approved"
                                ? "admin-badge-green"
                                : "admin-badge-amber"
                            }
                          >
                            {v.status || "Pending"}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleVolunteerStatus(v._id, "Pending")
                            }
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
                            {v.status === "Approved" ? "Approved ✓" : "Approve"}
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
              {renderSectionStatusBar("Inbox Status", [
                {
                  label: "Unread",
                  filterValue: "Unread",
                  value: unreadContactsCount,
                  tone: "amber",
                },
                {
                  label: "Resolved",
                  filterValue: "Resolved",
                  value: resolvedContactsCount,
                  tone: "green",
                },
              ])}

              <h3 className="admin-box-title">
                ✉️ Help Desk Inquiries ({contacts.length})
              </h3>
              {contacts.length === 0 ? (
                <p className="admin-empty-text">No messages received yet.</p>
              ) : (
                <div className="admin-stack-sm">
                  {contacts
                    .filter(
                      (c) =>
                        statusFilter === "All" ||
                        (c.status || "Unread") === statusFilter
                    )
                    .map((c) => (
                      <div key={c._id} className="admin-row-card">
                        <div className="admin-row-main">
                          <strong>{c.name}</strong> ({c.email}): {c.message}
                        </div>
                        <div className="admin-action-inline">
                          <span
                            className={
                              c.status === "Resolved"
                                ? "admin-badge-green"
                                : "admin-badge-amber"
                            }
                          >
                            {c.status || "Unread"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleInboxStatus(c._id, "Resolved")}
                            className="admin-sync-btn"
                          >
                            Mark Resolved
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(c._id)}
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

          {activeTab === "donations" && (
            <div className="admin-box">
              {renderSectionStatusBar("Donations Summary", [
                {
                  label: "Total Amount",
                  value: `₹${totalDonations}`,
                  tone: "green",
                },
                {
                  label: "Verified Entries",
                  value: donations.length,
                  tone: "navy",
                },
              ])}

              <div className="admin-box-head">
                <h3 className="admin-box-title">
                  💰 Verified Sanctuary Donations ({donations.length})
                </h3>
                {donations.length > 0 && (
                  <button
                    type="button"
                    onClick={handleExportDonationsCsv}
                    className="admin-sync-btn"
                  >
                    ⬇ Export CSV
                  </button>
                )}
              </div>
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
                      <div className="admin-action-inline">
                        <span className="admin-badge-green">
                          {d.status || "Verified"}
                        </span>
                        <strong className="admin-donation-amt">
                          ₹{d.amount}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "users" && (
            <div className="admin-box">
              {renderSectionStatusBar("Portal Accounts Status", [
                {
                  label: "Admins",
                  filterValue: "admin",
                  value: adminUsersCount,
                  tone: "amber",
                },
                {
                  label: "Users",
                  filterValue: "user",
                  value: regularUsersCount,
                  tone: "navy",
                },
              ])}

              <h3 className="admin-box-title">
                👥 Registered Portal Accounts ({users.length})
              </h3>
              {users.length === 0 ? (
                <p className="admin-empty-text">
                  No registered users found yet.
                </p>
              ) : (
                <div className="admin-stack-sm">
                  {users
                    .filter(
                      (u) =>
                        statusFilter === "All" ||
                        (u.role || "user") === statusFilter
                    )
                    .map((u) => (
                      <div key={u._id} className="admin-row-card">
                        <div className="admin-row-main">
                          <strong>{u.name}</strong> ({u.email})
                        </div>
                        <div className="admin-action-inline">
                          <span
                            className={`admin-role-badge ${
                              u.role === "admin" ? "is-admin" : ""
                            }`}
                          >
                            {u.role || "user"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUserRoleToggle(u)}
                            className="admin-sync-btn"
                          >
                            {u.role === "admin" ? "Make User" : "Make Admin"}
                          </button>
                        </div>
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
