import React from 'react';
import styles from './HeroSection.module.css';

import { useNavigate } from "react-router-dom";

  


const HeroSection = () => {
  const navigate = useNavigate();

  const goToGifting = () => {
    navigate("/gifting");
  }
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Unwrap the Magic of Giving</h1>
        <p className={styles.heroSubtitle}>Your ultimate destination for memorable Secret Santa gift boxes.</p>
        <button className={styles.ctaButton} onClick={goToGifting}>Start Gifting Now</button>
      </div>
    </section>
  );
};

export default HeroSection;