
import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section about">
          <h2>QuickStay</h2>
          <p>
            QuickStay helps you explore beautiful destinations and book your perfect stay. 
            Discover new places, enjoy unique experiences, and travel with ease.
          </p>
        </div>

        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <ul>
            <li><strong>Phone:</strong> +92 300 1234567</li>
            <li><strong>Email:</strong> support@quickstay.com</li>
            <li><strong>Address:</strong> 123 Main Street, Karachi, Pakistan</li>
          </ul>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Destinations</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 QuickStay. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;