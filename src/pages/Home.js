// src/pages/Home.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate for redirect
import './Home.css';

const Home = () => {
  const navigate = useNavigate(); // for redirecting
  const [user, setUser] = useState(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [bookingInProgress, setBookingInProgress] = useState(false);

  // Load user on mount and redirect if not found
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/'); // redirect to login if no user
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  // Load bookings and unreadCount only if user is loaded
  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:8090/api/bookings/getAllBookings/${user.email}`)
        .then(res => res.json())
        .then(data => {
          setBookings(data);

          // Filter active bookings: only BOOKED or RESCHEDULED
          const activeBookings = data.filter(
            (b) => b.status === 'BOOKED' || b.status === 'RESCHEDULED'
          );
          setBookingInProgress(activeBookings.length > 0);

          // Set unreadCount only for active bookings (BOOKED/RESCHEDULED)
          const activeCount = activeBookings.length;

          const storedUnread = localStorage.getItem('unreadCount');
          if (storedUnread !== null) {
            // But ensure unread count never exceeds active bookings count
            const storedCount = Number(storedUnread);
            setUnreadCount(storedCount > activeCount ? activeCount : storedCount);
            localStorage.setItem('unreadCount', storedCount > activeCount ? activeCount : storedCount);
          } else {
            setUnreadCount(activeCount);
            localStorage.setItem('unreadCount', activeCount);
          }
        })
        .catch((err) => console.error('Failed to fetch bookings:', err));
    }
  }, [user?.email]);

  // If user is not loaded yet, don't render anything
  if (!user) {
    return null; // or a loading spinner if you want
  }

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
    if (unreadCount > 0) {
      setUnreadCount(0); // reset count on open
      localStorage.setItem('unreadCount', 0);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('unreadCount'); // clear unread count on logout
    navigate('/'); // use navigate instead of window.location.href
  };

  const clearNotifications = () => {
    setBookings([]);
    setUnreadCount(0);
    localStorage.setItem('unreadCount', 0);
  };

  // ... rest of your code remains exactly the same below this line ...
  
  const upcomingEvents = [
    {
      id: 1,
      title: 'Sunrise Yoga',
      date: 'Saturday, Aug 16',
      time: '6:00 AM - 7:00 AM',
      description: 'Start your weekend with a peaceful sunrise yoga session.',
      image: 'https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg',
    },
    {
      id: 2,
      title: 'Power Yoga Blast',
      date: 'Saturday, Aug 16',
      time: '8:00 AM - 9:00 AM',
      description: 'Boost your energy and flexibility with our power yoga class.',
      image: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg',
    },
    {
      id: 3,
      title: 'Sunset Yoga by the Beach',
      date: 'Sunday, Aug 17',
      time: '5:30 PM - 6:30 PM',
      description: 'Relax your body and mind as the sun sets over the water.',
      image: 'https://images.pexels.com/photos/4325466/pexels-photo-4325466.jpeg',
    },
  ];

  const bookEvent = (event) => {
    if (bookingInProgress) {
      alert('You already have an active booking. Complete it before booking another.');
      return;
    }

    const bookingPayload = {
      name: event.title,
      email: user.email,
      time: event.time,
    };

    fetch('http://localhost:8090/api/bookings/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingPayload),
    })
      .then((res) => res.json())
      .then((newBooking) => {
        setBookings((prev) => [...prev, newBooking]);
        setBookingInProgress(true);
        alert('Booking successful!');

        // Update unread count + localStorage for active bookings only
        const newCount = unreadCount + 1;
        setUnreadCount(newCount);
        localStorage.setItem('unreadCount', newCount);
      })
      .catch(() => alert('Booking failed! Please try again.'));
  };

  const updateBookingStatus = (id, status) => {
    const bookingToUpdate = bookings.find((b) => b.id === id);
    if (!bookingToUpdate) return;

    const updatedBooking = { ...bookingToUpdate, status };

    fetch(`http://localhost:8090/api/bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedBooking),
    })
      .then((res) => res.json())
      .then((updated) => {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? updated : b))
        );

        // Update bookingInProgress based on updated bookings (only BOOKED/RESCHEDULED)
        const activeBookings = bookings
          .map(b => (b.id === id ? updated : b))
          .filter((b) => b.status === 'BOOKED' || b.status === 'RESCHEDULED');
        setBookingInProgress(activeBookings.length > 0);

        // Update unread count accordingly
        const activeCount = activeBookings.length;
        setUnreadCount(activeCount);
        localStorage.setItem('unreadCount', activeCount);
      })
      .catch(() => alert('Failed to update booking. Please try again.'));
  };

  // Filter bookings to show in notifications panel: only BOOKED or RESCHEDULED
  const visibleBookings = bookings.filter(
    (booking) => booking.status === 'BOOKED' || booking.status === 'RESCHEDULED'
  );

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo"><i>HappyHost</i></div>

        <ul className="nav-links">
          <li><Link to="/home" className="link">Home</Link></li>
          <li><Link to="/services" className="link">Services</Link></li>
          <li><Link to="/about" className="link">About Us</Link></li>
        </ul>

        <div className="profile" onClick={toggleDropdown}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="profile"
            className="profile-icon"
          />
          <span className="profile-name">{user.firstName || user.email}</span>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="dropdown">
              <Link to="/myaccount" className="dropdown-item">My Account</Link>
              <div className="dropdown-item" onClick={handleLogout}>Logout</div>
            </div>
          )}

          {/* Notification Bell */}
          <div className="notification-container" onClick={toggleNotifications}>
            <span className="notification-bell">🔔</span>
            {unreadCount > 0 && (
              <span className="notification-count">{unreadCount}</span>
            )}
          </div>

          {/* Notifications Panel */}
          {notificationsOpen && (
            <div className="notifications-panel">
              <h4>Your Bookings</h4>
              {visibleBookings.length === 0 && <p>No bookings yet.</p>}
              <ul className="booking-list">
                {visibleBookings.map((booking) => (
                  <li key={booking.id} className="booking-item">
                    <div>
                      <strong>{booking.name}</strong> ({booking.time})
                      <br />
                      Status: <span className={`status status-${booking.status.toLowerCase()}`}>{booking.status}</span>
                    </div>
                    <div className="booking-actions">
                      <button
                        className="btn-reschedule"
                        onClick={() => updateBookingStatus(booking.id, 'RESCHEDULED')}
                      >
                        Reschedule
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => updateBookingStatus(booking.id, 'CANCELLED')}
                      >
                        Cancel
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="notification-panel-footer">
                <button className="btn-clear" onClick={clearNotifications}>Clear Notifications</button>
                <Link to="/notifications" className="view-all-link" onClick={() => setNotificationsOpen(false)}>
                  View all notifications
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Body */}
      <div className="body">
        <h1>Welcome to HappyHost, {user.firstName} {user.lastName}!</h1>

        {/* Upcoming Events Section */}
        <h2 className="animated-title">✨ Upcoming Yoga Events ✨</h2>
        <div className="events-grid">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="event-card">
              <img src={event.image} alt={event.title} className="event-image" />
              <div className="event-info">
                <h3>{event.title}</h3>
                <p className="event-date">{event.date}</p>
                <p className="event-time">{event.time}</p>
                <p className="event-desc">{event.description}</p>
                <button
                  className="book-btn"
                  disabled={bookingInProgress}
                  onClick={() => bookEvent(event)}
                >
                  {bookingInProgress ? 'Complete existing booking first' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} HappyHost. All Rights Reserved.</p>
          <p>
            Visit our <Link to="/about">About Us</Link> page to learn more about our mission, team, and values.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;
