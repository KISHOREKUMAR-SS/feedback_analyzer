import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

function Navigation({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h2>📊 Feedback Analyzer</h2>
        </div>

        <ul className="nav-menu">
          <li>
            <button onClick={() => navigate('/dashboard')} className="nav-link">
              Dashboard
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/submit-feedback')} className="nav-link">
              Submit Feedback
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/my-feedback')} className="nav-link">
              My Feedback
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/analytics')} className="nav-link">
              Analytics
            </button>
          </li>
        </ul>

        <div className="nav-user">
          <span className="user-name">{user?.name}</span>
          <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
