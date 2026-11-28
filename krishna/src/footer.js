import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-bar">
        <button
          type="button"
          onClick={scrollToTop}
          className="footer-back-to-top"
        >
          ▲ Back to top
        </button>
      </div>

      <div className="footer-main">
        <div className="footer-grid">
          {/* BRAND COLUMN */}
          <div className="footer-brand">
            <div className="footer-brand-head">
              <span className="footer-brand-icon" aria-hidden="true">
                🐾
              </span>
              <div>
                <div className="footer-brand-name">DogCanine</div>
                <div className="footer-brand-sub">SANCTUARY • SURAT</div>
              </div>
            </div>
            <p>
              Dog rescue, veterinary care, daily nutrition, and responsible
              adoption support in Surat, Gujarat.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/adoption">Adoption</Link>
              </li>
              <li>
                <Link to="/care">Vet &amp; Diet Care</Link>
              </li>
              <li>
                <Link to="/rescue">24/7 Rescue</Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT LINKS */}
          <div className="footer-col">
            <h3>Support &amp; Sanctuary</h3>
            <ul>
              <li>
                <Link to="/donate">Donate &amp; Support</Link>
              </li>
              <li>
                <Link to="/volunteer">Volunteer</Link>
              </li>
              <li>
                <Link to="/about">About Sanctuary</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/admin">Admin Desk</Link>
              </li>
            </ul>
          </div>

          {/* HELPLINE BOX */}
          <div className="footer-helpline-card">
            <span className="footer-helpline-label">24/7 RESCUE HELPLINE</span>
            <a href="tel:+918140189202" className="footer-helpline-phone">
              +91 81401 89202
            </a>
            <div className="footer-helpline-addr">Surat, Gujarat, India</div>
            <div className="footer-helpline-email">atul7179@gmail.com</div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 DogCanine Sanctuary — Surat, Gujarat. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;