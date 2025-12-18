import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Secret Santa
        </Link>
      </div>
      <nav className={styles.nav}>
        <ul>
          {/* Use Link instead of a tag */}
          <li><Link to="/" className={styles.navLink}>Home</Link></li>
          <li><Link to="/gifting" className={styles.navLink}>Gifting</Link></li>
          <li><Link to="/about" className={styles.navLink}>About</Link></li>
          <li><Link to="/contact" className={styles.navLink}>Contact</Link></li>
        </ul>
      </nav>
      <button className={styles.signInButton}>Sign In</button>
    </header>
  );
};

export default Header;