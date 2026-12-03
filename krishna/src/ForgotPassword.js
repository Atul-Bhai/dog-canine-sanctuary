import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./ForgotPassword.css";

const API_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

function ForgotPassword() {
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Please enter your registered email address.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please re-enter.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: cleanEmail,
          newPassword,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || "Unable to reset password.");
        return;
      }

      setMessage(
        result.message ||
          "Password reset successfully! Redirecting to login..."
      );
      setNewPassword("");
      setConfirmPassword("");

      redirectTimerRef.current = setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (err) {
      console.error("Forgot password error:", err);
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="forgot-page">
      <div className="forgot-wrapper">
        {/* LEFT BRAND PANEL */}
        <div className="forgot-brand">
          <Link to="/" className="forgot-logo-box">
            <img src="/logo.jpeg" alt="DogCanine Sanctuary" />
          </Link>

          <div className="forgot-brand-name">DogCanine</div>
          <div className="forgot-brand-subtitle">SANCTUARY • SURAT</div>
          <div className="forgot-line" />

          <h1>
            Don&apos;t worry.
            <br />
            We&apos;ve got <span>you.</span>
          </h1>

          <p>
            Reset your password securely and get back to your DogCanine
            Sanctuary account.
          </p>

          <div className="forgot-brand-points">
            <div>
              <span>🐾</span>
              <strong>Safe &amp; Secure</strong>
            </div>

            <div>
              <span>🔐</span>
              <strong>Protected Account</strong>
            </div>

            <div>
              <span>❤️</span>
              <strong>Surat Rescue Desk</strong>
            </div>
          </div>
        </div>

        {/* FORM PANEL */}
        <div className="forgot-card">
          <div className="forgot-nav-row">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="forgot-back-btn"
            >
              ← Back to Login
            </button>

            <Link to="/" className="forgot-home-link">
              Home
            </Link>
          </div>

          <div className="forgot-eyebrow">ACCOUNT RECOVERY</div>

          <h2>
            Reset Your <span>Password</span>
          </h2>

          <p className="forgot-description">
            Enter your registered email address and choose a new password.
          </p>

          {error && (
            <div className="forgot-alert forgot-alert-error">
              <span className="forgot-alert-badge">!</span>
              <div>
                <strong>Something went wrong</strong>
                <p>{error}</p>
              </div>
            </div>
          )}

          {message && (
            <div className="forgot-alert forgot-alert-success">
              <span className="forgot-alert-badge">✓</span>
              <div>
                <strong>Success</strong>
                <p>{message}</p>
              </div>
            </div>
          )}

          <form className="forgot-form" onSubmit={handleSubmit}>
            <div className="forgot-field">
              <label htmlFor="forgot-email">Registered Email Address *</label>
              <div className="forgot-input">
                <span>✉️</span>
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <div className="forgot-field">
              <label htmlFor="forgot-new-pass">New Password *</label>
              <div className="forgot-input">
                <span>🔒</span>
                <input
                  id="forgot-new-pass"
                  type="password"
                  placeholder="Enter new password (min 6 chars)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <div className="forgot-field">
              <label htmlFor="forgot-confirm-pass">Confirm New Password *</label>
              <div className="forgot-input">
                <span>🛡️</span>
                <input
                  id="forgot-confirm-pass"
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="forgot-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="forgot-spinner" />
                  Updating Password...
                </>
              ) : (
                <>
                  Reset Password
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          <div className="forgot-back">
            <span>Remember your password?</span>
            <Link to="/login">Back to Login →</Link>
          </div>

          <div className="forgot-security">
            Your account information is securely protected
          </div>
        </div>
      </div>
    </section>
  );
}

export default ForgotPassword;