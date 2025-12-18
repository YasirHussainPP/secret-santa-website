import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.mainTitle}>About <span className={styles.redText}>Us</span></h1>

      {/* HOW IT WORKS SECTION */}
      <div className={styles.howItWorksContainer}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        
        <div className={styles.stepsWrapper}>
          <div className={`${styles.stepCard} ${styles.redGlow}`}>
            <div className={styles.icon}>👤</div>
            <h3>1. Sign Up & Create Profile</h3>
          </div>

          <div className={`${styles.stepCard} ${styles.redGlow}`}>
            <div className={styles.icon}>🔀</div>
            <h3>2. Get Matched Secretly</h3>
          </div>

          <div className={`${styles.stepCard} ${styles.greenGlow}`}>
            <div className={styles.icon}>🎁</div>
            <h3>3. Send & Receive Joy</h3>
          </div>
          
          {/* Connecting line for desktop */}
          <div className={styles.connectorLine}></div>
        </div>
      </div>

      {/* MISSION SECTION */}
      <div className={styles.missionContainer}>
        <h2 className={styles.sectionTitle}>About Our Mission</h2>
        <p className={styles.missionText}>
          Our Secret Santa Gift Box Service is an inspired gift-sharing platform designed to help friends 
          and families find the most meaningful ways to celebrate. We are a dedicated partnership 
          producing modern and creative energies to activate strategic gifting of comfort, 
          happiness, and connection during the festive season.
        </p>
      </div>
    </div>
  );
};

export default About;