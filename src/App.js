// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LoginForm from './pages/LoginPage';
import RegisterForm from './pages/RegisterPage';
import Home from './pages/Home';
import Notifications from './pages/Notifications';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';

function App() {
  const [user, setUser] = useState(null); // Global user state

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm setUser={setUser} />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/home" element={<Home user={user} />} />
        <Route path="/notifications" element={<Notifications user={user} />} />
        <Route path="/about" element={<AboutUs user={user} />} />
        <Route path="/services" element={<Services user={user} />} />
      </Routes>
    </Router>
  );
}

export default App;