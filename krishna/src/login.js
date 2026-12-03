import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

const API_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const AUTHORIZED_ADMIN_EMAILS = [
  "kanhaiya121@gmail.com",
  "atul7179@gmail.com",
  "sumit77@gmail.com",
];

function Login() {
  const navigate = useNavigate();

  const [loginMode, setLoginMode] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title =
      loginMode === "admin"
        ? "Admin Portal | DogCanine Sanctuary"
        : "Login | DogCanine Sanctuary";
  }, [loginMode]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  const handleModeSwitch = (mode) => {
    setLoginMode(mode);
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const isAllowedAdminEmail = AUTHORIZED_ADMIN_EMAILS.includes(cleanEmail);

    if (loginMode === "admin" && !isAllowedAdminEmail) {
      setError(
        "Access Denied: This email is not in the authorized Admin list."
      );
      return;
    }

    setLoading(true);

    const endpoint =
      loginMode === "admin"
        ? `${API_URL}/api/auth/admin-login`
        : `${API_URL}/api/auth/login`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: cleanEmail,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      const token = data.token;
      const user = data.user;

      if (!token || !user) {
        setError("Login successful but authentication data is missing.");
        return;
      }

      const normalizedUserEmail = String(user.email || cleanEmail)
        .trim()
        .toLowerCase();
      const roleFromApi = String(user.role || "").toLowerCase();
      const isAdmin =
        roleFromApi === "admin" ||
        Boolean(user.isAdmin) ||
        AUTHORIZED_ADMIN_EMAILS.includes(normalizedUserEmail);

      if (loginMode === "admin" && !isAdmin) {
        setError("Access Denied: Only authorized Admins can login here.");
        return;
      }

      localStorage.clear();
      localStorage.setItem("token", token);
      if (isAdmin) {
        localStorage.setItem("adminToken", token);
      }
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", normalizedUserEmail);
      localStorage.setItem("userRole", isAdmin ? "admin" : "user");
      localStorage.setItem("isAdmin", isAdmin ? "true" : "false");
      localStorage.setItem("rememberMe", rememberMe ? "true" : "false");
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.id || user._id || "",
          name: user.name || "",
          email: normalizedUserEmail,
          role: isAdmin ? "admin" : "user",
          isAdmin,
        })
      );

      if (isAdmin) {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      console.error("Login request error:", err);
      setError(
        "Unable to connect to server. Please check your API URL and backend status."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-shell">
      <section className="login-hero">
        <div>
          <Link to="/" className="login-brand">
            <img
              src="/logo.jpeg"
              alt="DogCanine Sanctuary Logo"
              className="login-brand-logo"
            />
            <div className="login-brand-text">
              <strong>DogCanine</strong>
              <span>SANCTUARY • SURAT</span>
            </div>
          </Link>

          <div className="login-hero-pill">
            {loginMode === "admin"
              ? "Restricted Admin Portal"
              : "Welcome Back"}
          </div>

          <h1>
            {loginMode === "admin" ? (
              <>
                Sanctuary Control <span>Admin Access Only.</span>
              </>
            ) : (
              <>
                Give Every Dog <span>A Second Chance.</span>
              </>
            )}
          </h1>

          <p>
            {loginMode === "admin"
              ? "Authorized staff and administrators only. Manage veterinary care, diet charts, adoptions, rescue reports, and sanctuary records."
              : "Together, we can rescue, care for, and find loving forever homes for dogs in Surat."}
          </p>
        </div>

        <div className="login-hero-footer">
          DogCanine Sanctuary • Surat, Gujarat
        </div>
      </section>

      <section className="login-form-pane">
        <div className="login-card">
          <button
            type="button"
            onClick={handleBack}
            className="login-back-btn"
          >
            ← Back
          </button>

          <div className="login-mode-switch">
            <button
              type="button"
              onClick={() => handleModeSwitch("user")}
              className={`login-mode-btn ${
                loginMode === "user" ? "is-user-active" : ""
              }`}
            >
              User Login
            </button>

            <button
              type="button"
              onClick={() => handleModeSwitch("admin")}
              className={`login-mode-btn ${
                loginMode === "admin" ? "is-admin-active" : ""
              }`}
            >
              Admin Only
            </button>
          </div>

          <div className="login-card-head">
            <div className="login-card-eyebrow">
              {loginMode === "admin" ? "ADMINISTRATION" : "WELCOME BACK"}
            </div>
            <h2>
              {loginMode === "admin"
                ? "Admin Portal Login"
                : "Login to your account"}
            </h2>
            <p>
              {loginMode === "admin"
                ? "Authorized admin accounts can sign in here."
                : "Continue your journey with DogCanine Sanctuary."}
            </p>
          </div>

          {error && (
            <div className="login-error-box">
              <strong>Login failed: </strong>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="login-form">
            <div className="login-field">
              <label htmlFor="login-email">
                {loginMode === "admin" ? "Admin Email Address" : "Email Address"}
              </label>
              <input
                id="login-email"
                type="email"
                placeholder={
                  loginMode === "admin"
                    ? "Enter authorized admin email"
                    : "Enter your email"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                disabled={loading}
                className="login-input"
              />
            </div>

            <div className="login-field">
              <div className="login-pass-label-row">
                <label htmlFor="login-password">Password</label>
                <Link to="/forgot-password" className="login-forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <div className="login-pass-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  disabled={loading}
                  className="login-input login-pass-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="login-eye-btn"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <label className="login-remember-row">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={loading}
              />
              <span>Remember me</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="login-submit-btn"
            >
              {loading
                ? "Verifying..."
                : loginMode === "admin"
                ? "Login as Admin →"
                : "Login to Account →"}
            </button>
          </form>

          {loginMode === "user" && (
            <div className="login-signup-row">
              <span>Don&apos;t have an account? </span>
              <Link to="/signup">Create Account</Link>
            </div>
          )}

          <div className="login-home-row">
            <Link to="/">← Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;