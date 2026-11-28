import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./donation.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Donation() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI / QR");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  const finalAmount = customAmount ? Number(customAmount) : Number(amount);
  const upiId = "8140189202@ybl";
  const upiDeepLink = `upi://pay?pa=${upiId}&pn=Dog%20Canine%20Sanctuary&am=${finalAmount}&cu=INR`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiDeepLink
  )}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleConfirmDonation = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!finalAmount || finalAmount < 10) {
      setErrorMsg("Please select or enter a valid amount (minimum ₹10).");
      return;
    }
    if (!donorName.trim()) {
      setErrorMsg("Please enter your full name for the receipt.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/donation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: donorName,
          email: donorEmail,
          phone: donorPhone,
          amount: finalAmount,
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReceipt({
          id: data.donation?._id?.slice(-8).toUpperCase() || "DCS2026",
          name: donorName,
          amount: finalAmount,
          method: paymentMethod,
          date: new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        });
      } else {
        setErrorMsg(data.message || "Unable to record contribution.");
      }
    } catch {
      setErrorMsg("Server connection error. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  const slabs = [
    { val: 250, label: "1 Week Kibble", badge: "MEAL CARE" },
    { val: 500, label: "Vaccination", badge: "POPULAR" },
    { val: 1100, label: "Full Medical Care", badge: "VET & DIET" },
    { val: 2500, label: "Rescue Surgery", badge: "CRITICAL CARE" },
  ];

  const activeSlab = slabs.find(
    (s) => !customAmount && Number(amount) === s.val
  );

  return (
    <main className="donation-page">
      <div className="donation-container">
        {/* TOP BAR */}
        <div className="donation-top-bar">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="donation-back-btn"
          >
            ← Back
          </button>

          <span className="donation-top-badge">
            🐾 Sanctuary Care &amp; Meal Support • Surat
          </span>
        </div>

        {/* NAVY HERO BANNER */}
        <section className="donation-hero">
          <div className="donation-hero-grid">
            <div>
              <span className="donation-hero-pill">
                DOGCANINE SANCTUARY • SURAT
              </span>
              <h1>
                Support <span>Sanctuary Care</span>
              </h1>
              <p>
                Choose a sponsorship slab, enter your details, and generate an
                instant receipt for food, vaccination, and rescue care.
              </p>
            </div>

            <div className="donation-hero-stats">
              <div className="donation-stat-box">
                <strong>100%</strong>
                <span>Direct Care Focus</span>
              </div>
              <div className="donation-stat-box">
                <strong>Instant</strong>
                <span>Printable Receipt</span>
              </div>
              <div className="donation-stat-box">
                <strong>24/7</strong>
                <span>Rescue &amp; Vet Desk</span>
              </div>
            </div>
          </div>
        </section>

        {receipt ? (
          <div className="donation-receipt-card">
            <div className="donation-receipt-head">
              <span className="donation-receipt-badge">
                ✓ Contribution Receipt
              </span>
              <h2>DogCanine Sanctuary</h2>
              <p>Surat, Gujarat • Helpline: +91 81401 89202</p>
            </div>

            <div className="donation-receipt-rows">
              <div>
                <span>Receipt No:</span>
                <strong>#{receipt.id}</strong>
              </div>
              <div>
                <span>Name:</span>
                <strong>{receipt.name}</strong>
              </div>
              <div>
                <span>Payment Mode:</span>
                <strong>{receipt.method}</strong>
              </div>
              <div>
                <span>Date:</span>
                <strong>{receipt.date}</strong>
              </div>
              <div className="is-total">
                <strong>Amount:</strong>
                <strong>₹{receipt.amount}</strong>
              </div>
            </div>

            <div className="donation-receipt-actions">
              <button
                type="button"
                onClick={() => window.print()}
                className="donation-print-btn"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="donation-again-btn"
              >
                Contribute Again
              </button>
            </div>
          </div>
        ) : (
          <div className="donation-grid">
            {/* LEFT: AMOUNT & DETAILS */}
            <div className="donation-card">
              <div className="donation-card-header navy">
                <span>Sponsorship Amount &amp; Details</span>
                <span className="donation-header-chip">STEP 1 &amp; 2</span>
              </div>

              <div className="donation-card-body">
                {errorMsg && (
                  <div className="donation-error-box">{errorMsg}</div>
                )}

                <div className="donation-step-row">
                  <strong className="donation-step-title">
                    Step 1: Select Amount
                  </strong>
                  {activeSlab && (
                    <span className="donation-active-slab-tag">
                      Selected: {activeSlab.label}
                    </span>
                  )}
                </div>

                <div className="donation-slabs-grid">
                  {slabs.map((s) => {
                    const active = !customAmount && amount === s.val;
                    return (
                      <button
                        key={s.val}
                        type="button"
                        onClick={() => {
                          setAmount(s.val);
                          setCustomAmount("");
                        }}
                        className={`donation-slab-btn ${
                          active ? "is-active" : ""
                        }`}
                      >
                        <div className="donation-slab-top">
                          <span className="donation-slab-amt">₹{s.val}</span>
                          <span className="donation-slab-tag">{s.badge}</span>
                        </div>
                        <div className="donation-slab-label">{s.label}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="donation-custom-wrap">
                  <label htmlFor="don-custom-amt">
                    Or Enter Custom Amount (₹ INR)
                  </label>
                  <input
                    id="don-custom-amt"
                    type="number"
                    placeholder="Enter amount (e.g. 1500)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="donation-input"
                  />
                </div>

                <strong className="donation-step-title">
                  Step 2: Receipt Details
                </strong>

                <div className="donation-fields-stack">
                  <div>
                    <label htmlFor="don-name">Full Name *</label>
                    <input
                      id="don-name"
                      placeholder="Enter your full name"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="donation-input"
                    />
                  </div>

                  <div className="donation-two-col">
                    <div>
                      <label htmlFor="don-email">Email</label>
                      <input
                        id="don-email"
                        type="email"
                        placeholder="you@example.com"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="donation-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="don-phone">Mobile Number</label>
                      <input
                        id="don-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                        className="donation-input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: PAYMENT BOX */}
            <div className="donation-card donation-payment-card">
              <div className="donation-payment-banner">
                <div>
                  <div className="donation-banner-sub">SELECTED AMOUNT</div>
                  <div className="donation-banner-amt">₹{finalAmount || 0}</div>
                </div>
                <div className="donation-banner-right">
                  <strong>Instant Receipt</strong>
                  <span>{paymentMethod}</span>
                </div>
              </div>

              <div className="donation-tabs">
                {["UPI / QR", "Debit/Credit Card", "Net Banking"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPaymentMethod(tab)}
                    className={`donation-tab-btn ${
                      paymentMethod === tab ? "is-active" : ""
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="donation-payment-body">
                {paymentMethod === "UPI / QR" ? (
                  <>
                    <div className="donation-qr-caption">
                      Scan QR using any UPI app (GPay, PhonePe, Paytm, BHIM)
                    </div>

                    <div className="donation-qr-frame">
                      <img src={qrImageUrl} alt="UPI QR Code" />
                    </div>

                    <div className="donation-upi-box">
                      <div>
                        <div className="donation-upi-label">SANCTUARY UPI ID</div>
                        <strong className="donation-upi-val">{upiId}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="donation-copy-btn"
                      >
                        {copiedUpi ? "✓ Copied" : "Copy UPI ID"}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="donation-alt-box">
                    <span className="donation-alt-badge">PAYMENT MODE</span>
                    <p>
                      Enter your name on the left and confirm below to record
                      your <strong>{paymentMethod}</strong> contribution of{" "}
                      <strong>₹{finalAmount || 0}</strong>.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleConfirmDonation}
                  disabled={loading}
                  className="donation-confirm-btn"
                >
                  {loading
                    ? "Generating Receipt..."
                    : `Confirm & Generate ₹${finalAmount || 0} Receipt →`}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Donation;