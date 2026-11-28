import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./message.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function MessageAdmin() {
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const getToken = () =>
    localStorage.getItem("token") || localStorage.getItem("adminToken") || "";

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = getToken();
      const res = await fetch(`${API_URL}/api/contact`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();

      if (!res.ok || data.success === false) {
        setError(data.message || "Failed to load messages.");
        setMessages([]);
        return;
      }

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.messages)
        ? data.messages
        : Array.isArray(data.data)
        ? data.data
        : [];

      setMessages(list);
    } catch {
      setError("Unable to connect to server.");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this message?");
    if (!ok) return;

    setDeletingId(id);
    setError("");
    try {
      const token = getToken();
      const res = await fetch(`${API_URL}/api/contact/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();

      if (!res.ok || data.success === false) {
        setError(data.message || "Failed to delete message.");
        return;
      }

      setMessages((prev) =>
        prev.filter((item) => (item._id || item.id) !== id)
      );
    } catch {
      setError("Unable to delete message right now.");
    } finally {
      setDeletingId("");
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredMessages = messages.filter((item) => {
    if (!q) return true;
    return (
      String(item.name || "").toLowerCase().includes(q) ||
      String(item.email || "").toLowerCase().includes(q) ||
      String(item.phone || "").toLowerCase().includes(q) ||
      String(item.subject || "").toLowerCase().includes(q) ||
      String(item.message || "").toLowerCase().includes(q)
    );
  });

  const formatDate = (value) => {
    if (!value) return "Recent";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "Recent";
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="message-admin-page">
      {/* HERO */}
      <section className="message-admin-hero">
        <div className="message-hero-inner">
          <div>
            <div className="message-eyebrow">
              <span></span>
              ADMIN DESK • DOGCANINE SANCTUARY
            </div>
            <h1>Sanctuary Messages</h1>
            <p>
              View, search, and manage inquiries submitted from the Contact
              page for DogCanine Sanctuary in Surat.
            </p>
          </div>

          <div className="message-hero-actions">
            <button
              type="button"
              onClick={fetchMessages}
              disabled={loading}
              className="message-refresh-btn"
            >
              {loading ? "Refreshing..." : "Refresh Messages"}
            </button>
            <Link to="/admin" className="message-dashboard-btn">
              ← Back to Admin
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="message-admin-content">
        {/* STATS */}
        <div className="message-stats">
          <div className="message-stat-card">
            <div className="message-stat-icon">✉️</div>
            <div>
              <div className="message-stat-label">Total Messages</div>
              <div className="message-stat-number">{messages.length}</div>
              <div className="message-stat-description">
                All received contact inquiries
              </div>
            </div>
          </div>

          <div className="message-stat-card">
            <div className="message-stat-icon">🔎</div>
            <div>
              <div className="message-stat-label">Matching Results</div>
              <div className="message-stat-number">
                {filteredMessages.length}
              </div>
              <div className="message-stat-description">
                Currently displayed after filter
              </div>
            </div>
          </div>

          <div className="message-stat-card stat-green">
            <div className="message-stat-icon">✅</div>
            <div>
              <div className="message-stat-label">Desk Status</div>
              <div className="message-stat-word">Active</div>
              <div className="message-stat-description">
                Surat sanctuary inbox connected
              </div>
            </div>
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="message-toolbar">
          <div className="message-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search by name, email, phone, subject, or message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="message-clear-search"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="message-result-count">
            Showing {filteredMessages.length} of {messages.length}
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="message-error">
            <div className="message-error-icon">!</div>
            <div>
              <strong>Unable to load messages</strong>
              <p>{error}</p>
            </div>
            <button type="button" onClick={fetchMessages}>
              Retry
            </button>
          </div>
        )}

        {/* LIST / STATES */}
        <section className="message-list-section">
          <div className="message-list-heading">
            <div className="message-section-label">INBOX FEED</div>
            <h2>Submitted Inquiries</h2>
            <p>
              Messages sent through the contact form appear below with sender
              details and timestamps.
            </p>
          </div>

          {loading ? (
            <div className="message-state-card">
              <div className="message-loader"></div>
              <h3>Loading messages...</h3>
              <p>Fetching inquiries from the sanctuary server.</p>
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="message-state-card">
              <div className="message-empty-icon">📭</div>
              <h3>No messages found</h3>
              <p>
                {searchQuery
                  ? "No inquiry matched your current search term."
                  : "No contact messages have been received yet."}
              </p>
              {searchQuery && (
                <button
                  type="button"
                  className="message-reset-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Reset Search
                </button>
              )}
            </div>
          ) : (
            <div className="message-list">
              {filteredMessages.map((item, idx) => {
                const id = item._id || item.id || String(idx);
                const initial = String(item.name || "U")
                  .charAt(0)
                  .toUpperCase();

                return (
                  <article key={id} className="message-card">
                    <div className="message-card-top">
                      <div className="message-person">
                        <div className="message-avatar">{initial}</div>
                        <div>
                          <div className="message-person-label">SENDER</div>
                          <h3>{item.name || "Unnamed User"}</h3>
                          <div className="message-id">ID: {id}</div>
                        </div>
                      </div>

                      <div className="message-status">
                        <span></span>
                        Received
                      </div>
                    </div>

                    <div className="message-details">
                      <div className="message-detail">
                        <div className="message-detail-icon">✉️</div>
                        <div>
                          <span>Email</span>
                          <strong>{item.email || "Not provided"}</strong>
                        </div>
                      </div>

                      <div className="message-detail">
                        <div className="message-detail-icon">📞</div>
                        <div>
                          <span>Phone</span>
                          <strong>{item.phone || "Not provided"}</strong>
                        </div>
                      </div>

                      <div className="message-detail">
                        <div className="message-detail-icon">🏷️</div>
                        <div>
                          <span>Subject</span>
                          <strong>{item.subject || "General Inquiry"}</strong>
                        </div>
                      </div>

                      <div className="message-detail">
                        <div className="message-detail-icon">🕒</div>
                        <div>
                          <span>Received At</span>
                          <strong>
                            {formatDate(item.createdAt || item.date)}
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="message-body">
                      <div className="message-body-heading">
                        <span>💬</span>
                        <strong>Message</strong>
                      </div>
                      <p>{item.message || "No message content."}</p>
                    </div>

                    <div className="message-card-footer">
                      <div className="message-current-status">
                        <span></span>
                        Synced with sanctuary database
                      </div>

                      <button
                        type="button"
                        className="message-delete-btn"
                        disabled={deletingId === id}
                        onClick={() => handleDelete(id)}
                      >
                        {deletingId === id ? "Deleting..." : "Delete Message"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default MessageAdmin;