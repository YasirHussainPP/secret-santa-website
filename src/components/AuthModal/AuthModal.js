import React, { useState } from 'react';
import styles from './AuthModal.module.css';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup

  if (!isOpen) return null;

  // Prevent clicks inside the modal from closing it
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContainer} onClick={handleModalClick}>
        <button className={styles.closeButton} onClick={onClose}>&times;</button>
        
        <div className={styles.header}>
          <h2>{isLogin ? 'Welcome Back' : 'Join Secret Santa'}</h2>
          <p className={styles.subtitle}>
            {isLogin 
              ? 'Sign in to manage your gift exchanges.' 
              : 'Create an account to start gifting.'}
          </p>
        </div>

        <form className={styles.form}>
          {!isLogin && (
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input type="text" placeholder="Santa Claus" />
            </div>
          )}
          
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input type="email" placeholder="santa@northpole.com" />
          </div>

          <div className={styles.inputGroup}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>

          <button type="submit" className={styles.submitButton}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span 
              className={styles.toggleLink} 
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;