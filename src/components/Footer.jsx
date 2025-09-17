import React, { useState, useEffect } from 'react';
import './Footer.css';
import NavbarSocialMedia from './connectors/NavbarSocialMedia';

const Footer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextMatch, setNextMatch] = useState(null);

  // Mock data for next match (replace with real API in production)
  const mockNextMatch = {
    teams: "Mumbai Indians vs Chennai Super Kings",
    date: "May 12, 2024",
    time: "19:30 IST",
    venue: "Wankhede Stadium, Mumbai"
  };

  // Official IPL social media links
  

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simulate fetching next match data
    setNextMatch(mockNextMatch);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  return (
    <footer className="ipl-footer">
      <div className="footer-container">
        {/* Real-time Information Section */}
        <div className="footer-section real-time-section">
          <h3>Live IPL Updates</h3>
          <div className="time-display">
            <span>Current Time (IST):</span>
            <strong>{formatTime(currentTime)}</strong>
          </div>
          {nextMatch && (
            <div className="next-match">
              <h4>Next Match</h4>
              <p><strong>{nextMatch.teams}</strong></p>
              <p>{nextMatch.date} | {nextMatch.time}</p>
              <p>{nextMatch.venue}</p>
            </div>
          )}
        </div>

        {/* Quick Links Section */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/schedule">Schedule</a></li>
            <li><a href="/points-table">Points Table</a></li>
            <li><a href="/teams">Teams</a></li>
            <li><a href="/stats">Statistics</a></li>
            <li><a href="/highlights">Highlights</a></li>
            <li><a href="/fantasy">Fantasy League</a></li>
          </ul>
        </div>

        {/* Official Partners Section */}
        <div className="footer-section">
          <h3>Official Partners</h3>
          <div className="partners">
            <div className="partner-logo" id='Tata'>TATA</div>
            <div className="partner-logo" id='Dream11'>Dream11</div>
            <div className="partner-logo" id='CRED'>CRED</div>
            <div className="partner-logo" id='AMAZON'>AMAZON</div>
            <div className="partner-logo" id='BYJUS'>BYJU'S</div>
            <div className="partner-logo" id='Unacademy'>Unacademy</div>
            <div className="partner-logo" id='Upstox'>Upstox</div>
            <div className="partner-logo" id='Jio'>Jio</div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="footer-section social-section">
          <h3>Follow IPL</h3>
          <div className="social-links">
           <NavbarSocialMedia />
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Indian Premier League. All rights reserved.@Gautam Ghongade</p>
        </div>
        <div className="legal-links">
          <a href="/terms">Terms of Use</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/contact">Contact Us</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;