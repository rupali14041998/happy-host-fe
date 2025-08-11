import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Notifications.css';

const Notifications = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [rescheduleId, setRescheduleId] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [loading, setLoading] = useState(false);

  const timeSlots = [
    '6:00 AM - 7:00 AM',
    '8:00 AM - 9:00 AM',
    '5:30 PM - 6:30 PM',
  ];

  const fetchBookings = useCallback(async () => {
    if (!user?.email) return;
    try {
      console.log('Fetching bookings...');
      const res = await fetch(`http://localhost:8090/api/bookings/getAllBookings/${user.email}`);
      const data = await res.json();
      setBookings(data);
      console.log('Bookings fetched:', data);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateBooking = async (booking, newStatus, newTime = booking.time) => {
    const updatedBooking = {
      id: booking.id,
      name: booking.name,
      email: booking.email,
      time: newTime,
      status: newStatus,
    };

    setLoading(true);
    try {
      const res = await fetch('http://localhost:8090/api/bookings/updateBooking', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBooking),
      });

      const data = await res.json();
      console.log('Update response:', data);

      if (res.ok) {
        setRescheduleId(null);
        setSelectedTimeSlot('');
        await fetchBookings();
      } else {
        throw new Error(data?.message || 'Update failed');
      }
    } catch (err) {
      console.error('Error updating booking:', err);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (booking) => {
    const cancelledBooking = { ...booking, status: 'CANCELLED' };

    setLoading(true);
    try {
      const res = await fetch('http://localhost:8090/api/bookings/cancelBooking', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cancelledBooking),
      });

      const data = await res.json();
      console.log('Cancel response:', data);

      if (res.ok) {
        await fetchBookings();
      } else {
        throw new Error(data?.message || 'Cancel failed');
      }
    } catch (err) {
      console.error('Error cancelling booking:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) {
    return <p>Please login first.</p>;
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">HappyHost</div>
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About Us</Link></li>
        </ul>

        <div className="profile" title={user.firstName || user.email}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="profile"
            className="profile-icon"
          />
          <span className="profile-name">{user.firstName || user.email}</span>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Loading Progress */}
      {loading && <div className="progress-bar">Updating your booking, please wait...</div>}

      {/* Bookings Section */}
      <div className="notifications-body">
        <h2>Your Yoga Bookings</h2>
        <ul className="notifications-list">
          {bookings.map(b => (
            <li key={b.id} className="booking-item">
              <div className="booking-info">
                <strong>{b.name}</strong> — {b.time} —{' '}
                <span className={`status ${b.status.toLowerCase()}`}>{b.status}</span>
              </div>

              {rescheduleId === b.id ? (
                <div className="reschedule-section">
                  <select
                    value={selectedTimeSlot}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    disabled={loading}
                  >
                    <option value="">Select new time</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  <button
                    disabled={!selectedTimeSlot || loading}
                    onClick={() => updateBooking(b, 'RESCHEDULED', selectedTimeSlot)}
                  >
                    Confirm
                  </button>
                  <button disabled={loading} onClick={() => setRescheduleId(null)}>Cancel</button>
                </div>
              ) : (
                ['BOOKED', 'RESCHEDULED'].includes(b.status) && (
                  <div className="booking-actions">
                    <button disabled={loading} onClick={() => cancelBooking(b)}>Cancel</button>
                    <button disabled={loading} onClick={() => setRescheduleId(b.id)}>Reschedule</button>
                  </div>
                )
              )}
            </li>
          ))}
        </ul>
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

export default Notifications;
