import React from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent to the North Pole! 🎅");
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.glassWrapper}>
        
        {/* Left Side: The Form */}
        <div className={styles.formSection}>
          <h1 className={styles.title}>Get in Touch</h1>
          <p className={styles.subtitle}>
            Have a question about your Secret Santa box? We're here to help spread the joy.
          </p>
          
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="Jack Frost" required />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="jack@winter.com" required />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                placeholder="Tell us what's on your mind..." 
                required
              ></textarea>
            </div>

            <button type="submit" className={styles.submitButton}>
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side: Contact Info */}
        <div className={styles.infoSection}>
          <div className={styles.infoBlock}>
            <h3>Customer Support</h3>
            <p>support@secretsantabox.com</p>
            <p>+1 (555) 123-4567</p>
          </div>

          <div className={styles.infoBlock}>
            <h3>Headquarters</h3>
            <p>123 Candy Cane Lane</p>
            <p>North Pole, Arctic Circle</p>
          </div>

          <div className={styles.socials}>
            {/* Simple text placeholders for icons */}
            <span className={styles.socialIcon}><svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} viewBox="0 0 24 24">
	<path fill="#fff" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"></path>
</svg></span>
            <span className={styles.socialIcon}><svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} viewBox="0 0 24 24">
	<path fill="#fff" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"></path>
</svg></span>
            <span className={styles.socialIcon}><svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} viewBox="0 0 24 24">
	<path fill="#fff" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"></path>
</svg></span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;