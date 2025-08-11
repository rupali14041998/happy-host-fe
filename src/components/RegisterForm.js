import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    gender: '',
    password: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8090/api/users/register', formData);

      if (response.status === 200 || response.status === 201) {
        setMessage('User is registered. Please login to continue.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          mobile: '',
          gender: '',
          password: '',
          confirmPassword: '',
        });
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (err) {
      let backendMessage = '';

      // Check if response.data is an object with 'message' key
      if (err.response && err.response.data) {
        if (typeof err.response.data === 'string') {
          // If backend sends plain string error message
          backendMessage = err.response.data;
        } else if (err.response.data.message) {
          // If backend sends { message: "..." }
          backendMessage = err.response.data.message;
        } else {
          // If backend sends some other JSON, stringify it (optional)
          backendMessage = JSON.stringify(err.response.data);
        }
      }

      setError(backendMessage || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-form">
      <h2>Create Account</h2>

      {message && <p className="message success">{message}</p>}
      {error && <p className="message error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          name="mobile"
          placeholder="Mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
};

export default RegisterForm;
