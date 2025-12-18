import React from 'react';
import GiftBoxCard from '../components/GiftBoxCard/GiftBoxCard';
import styles from './Products.module.css';

// Importing images (you can reuse the ones from Home)
import giftBox1 from '../assets/gift-box-1.png';
import giftBox2 from '../assets/gift-box-2.png';
import giftBox3 from '../assets/gift-box-3.png';

// Extended product list
const allProducts = [
  { id: 1, name: 'Cozy Winter Box', price: 45.00, imageUrl: giftBox1, category: 'Comfort' },
  { id: 2, name: 'Festive Delight', price: 60.00, imageUrl: giftBox2, category: 'Foodie' },
  { id: 3, name: 'Classic Christmas', price: 38.50, imageUrl: giftBox3, category: 'Classic' },
  { id: 4, name: 'Holly Jolly', price: 52.00, imageUrl: giftBox1, category: 'Decor' },
  { id: 5, name: 'Secret Santa Treat', price: 30.00, imageUrl: giftBox2, category: 'Budget' },
  { id: 6, name: 'Joyful Gifting', price: 70.00, imageUrl: giftBox3, category: 'Premium' },
  { id: 7, name: 'Winter Wellness', price: 55.00, imageUrl: giftBox1, category: 'Self-care' },
  { id: 8, name: 'Chocolate Dreams', price: 42.00, imageUrl: giftBox2, category: 'Foodie' },
];

const Products = () => {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.headerSection}>
        <h1>Find the Perfect Gift</h1>
        <p>Browse our curated collection of Secret Santa surprises.</p>
        
        {/* Simple Filter Buttons */}
        <div className={styles.filterBar}>
          <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
          <button className={styles.filterBtn}>Foodie</button>
          <button className={styles.filterBtn}>Comfort</button>
          <button className={styles.filterBtn}>Under $30</button>
        </div>
      </div>

      <div className={styles.grid}>
        {allProducts.map(product => (
          <GiftBoxCard
            key={product.id}
            imageUrl={product.imageUrl}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;