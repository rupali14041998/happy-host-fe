// src/pages/AboutUs.js
import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";
import "./AboutUs.css";

function AboutUs() {
  const location = useLocation();
  const { user } = location.state || {};
  const [subject, setSubject] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Load reviews
  const fetchReviews = () => {
    if (user?.email) {
      fetch(`http://localhost:8090/api/reviews/${user.email}`)
        .then((res) => res.json())
        .then((data) => setReviews(data))
        .catch((err) => console.error("Error fetching reviews:", err));
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [user]);

  const handleStarClick = (value) => setRating(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !comment || !rating) {
      alert("Please fill all fields");
      return;
    }

    const payload = {
      subject,
      comment,
      rating,
      email: user.email,
    };

    fetch(`http://localhost:8090/api/reviews/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to submit review");
        return res.text();
      })
      .then(() => {
        alert("Review submitted successfully!");
        setSubject("");
        setComment("");
        setRating(0);
        fetchReviews();
      })
      .catch((err) => console.error("Error submitting review:", err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    fetch(`http://localhost:8090/api/reviews/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete review");
        return res.text();
      })
      .then(() => {
        alert("Review deleted successfully!");
        fetchReviews();
      })
      .catch((err) => console.error("Error deleting review:", err));
  };

  return (
    <div className="aboutus-container">
      {/* Navigation Bar */}
      <header className="top-navbar">
        <div className="logo"><i>HappyHost</i></div>
        <nav className="nav-links">
          <Link to="/home" state={{ user }}>Home</Link>
          <Link to="/services" state={{ user }}>Services</Link>
          <Link to="/aboutus" state={{ user }}>About Us</Link>
        </nav>
        <div className="user-section">
          {/* Notification Icon */}
          <div className="notification-icon">
            <FaBell />
            {notifications.length > 0 && (
              <span className="notification-badge">{notifications.length}</span>
            )}
          </div>
          {/* User Dropdown */}
          <div
            className="user-dropdown"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <FaUserCircle className="user-icon" />
            <span className="user-name">{user?.name || "Guest"}</span>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/account" state={{ user }}>My Account</Link>
                <Link to="/">Logout</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* About Us Section */}
      <section className="about-section">
        <h1>About Us</h1>
        <p>
          Welcome to <strong>HappyHost</strong>! We specialize in Yoga, Meditation, and Wellness
          programs designed to promote relaxation, improve health, and bring peace of mind.
        </p>
        <p>
          Our team is committed to providing accessible and effective wellness
          experiences for everyone, from beginners to experts.
        </p>

        {/* CSS Decorative Design */}
        <div className="about-decor">
          <div className="decor-circle circle1"></div>
          <div className="decor-circle circle2"></div>
          <div className="decor-wave"></div>
        </div>
      </section>

      {/* Review Form */}
      <section className="review-section">
        <h2>Submit Your Review</h2>
        <form className="review-form" onSubmit={handleSubmit}>
          <label>
            Subject (Yoga you booked):
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Morning Yoga"
            />
          </label>

          <label>
            Comments:
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your feedback here..."
            ></textarea>
          </label>

          <label>Rating:</label>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= rating ? "star selected" : "star"}
                onClick={() => handleStarClick(star)}
              >
                ★
              </span>
            ))}
          </div>

          <button type="submit">Submit Review</button>
        </form>
      </section>

      {/* Reviews List */}
      <section className="reviews-list">
        <h2>Your Reviews</h2>
        {reviews.length > 0 ? (
          reviews.map((r) => (
            <div key={r.id} className="review-card">
              <h3>{r.subject}</h3>
              <p>{r.comment}</p>
              <p>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
              <button
                className="delete-btn"
                onClick={() => handleDelete(r.id)}
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} HappyHost. All Rights Reserved.</p>
        <p>
          Visit our <a href="/aboutus" className="footer-link">About Us</a> page to learn more about our mission, team, and values.
        </p>
      </footer>
    </div>
  );
}

export default AboutUs;