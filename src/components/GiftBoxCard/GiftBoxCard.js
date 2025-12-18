import React from 'react';
import styles from './GiftBoxCard.module.css';

const GiftBoxCard = ({ imageUrl, name, price }) => {
  return (
    <div className={styles.card}>
      <img src={imageUrl} alt={name} className={styles.image} />
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.price}>${price.toFixed(2)}</p>
        <button className={styles.viewButton}>View Details</button>
      </div>
    </div>
  );
};

export default GiftBoxCard;