import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand Section */}
        <div className={styles.brandSection}>
          <h2 className={styles.logo}>Secret Santa</h2>
          <p className={styles.description}>
            Spreading festive cheer and mystery through curated gift boxes delivered straight to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.linksSection}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/gifting">Gifting</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Newsletter / Social */}
        <div className={styles.socialSection}>
          <h3>Stay Updated</h3>
          <div className={styles.socialIcons}>
            <span className={styles.icon}>Instagram</span>
            <span className={styles.icon}>Twitter</span>
          </div>
          <p className={styles.emailText}>support@secretsantabox.com</p>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} Secret Santa Gift Box Co. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;