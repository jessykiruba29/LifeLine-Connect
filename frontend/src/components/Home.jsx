import React from "react";
import "./home.css";
import { Link } from "react-router-dom";

function Homepage() {
  return (
    <div className="homepage">
     
      <nav className="navbar">
        <h2 className="logo">LifeLine Connect</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h1>Donate Blood, Save Lives</h1>
        <p>Connecting donors with hospitals instantly during emergencies.</p>
        <div className="hero-buttons">
          <Link to="/find">
            <button className="btn btn-find">Find Donor</button>
          </Link>
          <Link to="/register">
            <button className="btn btn-register">Register as Donor</button>
          </Link>
        </div>
      </section>

      
      <section className="info">
        <div className="card">
          <h3>Quick</h3>
          <p>Find blood donors instantly with location-based matching.</p>
        </div>
        <div className="card">
          <h3>Reliable</h3>
          <p>Verified donors and hospitals ensure trust and safety.</p>
        </div>
        <div className="card">
          <h3>For Rural</h3>
          <p>Supports small clinics and rural areas with fewer blood banks.</p>
        </div>
         <div className="card">
          <h3>Emergency Alerts</h3>
          <p>Instant notifications to nearby donors during critical needs.</p>
        </div>
        <div className="card">
          <h3>Donation History</h3>
          <p>Track past donations and eligibility for the next contribution.</p>
        </div>
        <div className="card">
          <h3>Community Support</h3>
          <p>Build a trusted donor community and save more lives together.</p>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Blood Donor App | 12762@gmail.com</p>
      </footer>
    </div>
  );
}

export default Homepage;
