  
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

  
  const Footer = () => {
    return (
      <div>
         <footer className="footer">
      <div className="footer-container">

        {/* Logo + About */}
        <div className="footer-section">
          <h3 className="footer-logo">FashionStore</h3>
          <p>Your trusted fashion destination for Men & Women. Shop the latest trends with comfort & confidence.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Mens Collection</li>
            <li>Womens Collection</li>
            <li>Contact</li>
            <li>About</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>Order Tracking</li>
            <li>Shipping & Returns</li>
            <li>FAQs</li>
            <li>Payment Options</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>
      </div>

      <hr />
      <p className="copyright">
        © {new Date().getFullYear()} FashionStore. All Rights Reserved.
      </p>
    </footer>
        
      </div>
    )
  }
  
  export default Footer