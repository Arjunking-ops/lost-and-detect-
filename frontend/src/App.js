import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import SearchItems from './pages/SearchItems';
import ItemDetail from './pages/ItemDetail';
import UserProfile from './pages/UserProfile';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('userId'));
  const [userName, setUserName] = useState(localStorage.getItem('userName') || '');

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <Router>
      <div className="App">
        <header className="header">
          <div className="container">
            <h1 className="logo">📸 Lost & Found</h1>
            <nav className="nav">
              <Link to="/" className="nav-link">Home</Link>
              {isLoggedIn ? (
                <>
                  <Link to="/search" className="nav-link">Search Items</Link>
                  <Link to="/report" className="nav-link">Report Lost Item</Link>
                  <Link to={`/profile/${localStorage.getItem('userId')}`} className="nav-link">
                    Profile ({userName})
                  </Link>
                  <button onClick={handleLogout} className="nav-link btn-logout">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="nav-link">Register</Link>
                </>
              )}
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {isLoggedIn ? (
              <>
                <Route path="/report" element={<ReportItem setIsLoggedIn={setIsLoggedIn} />} />
                <Route path="/search" element={<SearchItems />} />
                <Route path="/item/:id" element={<ItemDetail />} />
                <Route path="/profile/:id" element={<UserProfile />} />
              </>
            ) : (
              <>
                <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUserName={setUserName} />} />
                <Route path="/register" element={<Register setIsLoggedIn={setIsLoggedIn} setUserName={setUserName} />} />
              </>
            )}
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 Digital Lost & Found Portal. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
