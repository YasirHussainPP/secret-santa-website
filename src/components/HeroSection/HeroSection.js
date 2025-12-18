import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Unwrap the Magic of Giving</h1>
        <p className={styles.heroSubtitle}>Your ultimate destination for memorable Secret Santa gift boxes.</p>
        <button className={styles.ctaButton}>Start Gifting Now</button>
      </div>
    </section>
  );
};

export default HeroSection;