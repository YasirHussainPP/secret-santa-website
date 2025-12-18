import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

// Accept the prop here
const Header = ({ onOpenAuth }) => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Secret Santa
        </Link>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li><Link to="/" className={styles.navLink}>Home</Link></li>
          <li><Link to="/gifting" className={styles.navLink}>Gifting</Link></li>
          <li><Link to="/about" className={styles.navLink}>About</Link></li>
          <li><Link to="/contact" className={styles.navLink}>Contact</Link></li>
        </ul>
      </nav>
      {/* Add onClick handler here */}
      <button className={styles.signInButton} onClick={onOpenAuth}>
        Sign In
      </button>
    </header>
  );
};

export default Header;