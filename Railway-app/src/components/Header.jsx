import React from "react";
import '../styles/Header.scss'; 

export default function Header() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo-container">
          <div className="logo-icon">🚆</div>
          <div className="logo-text">
            <span className="logo-main">RAILWAY</span>
            <span className="logo-sub">BOOK YOUR JOURNEY</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#bookings">My Bookings</a>
          <a href="#pnr">PNR Status</a>
          <a href="#help">Help</a>
        </nav>
      </div>
      <div className="nav-right">
        <div className="icons">
          <span className="icon notification">🔔<span className="dot"></span></span>
        </div>
        <div className="user-profile">
          <div className="avatar">AK</div>
          <span className="username">Ansh Khare</span>
        </div>
      </div>
    </header>
  );
}