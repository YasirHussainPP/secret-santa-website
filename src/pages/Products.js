import React, { useState } from 'react';
import GiftBoxCard from '../components/GiftBoxCard/GiftBoxCard';
import styles from './Products.module.css';

// Reuse your assets
import giftBox1 from '../assets/gift-box-1.png';
import giftBox2 from '../assets/gift-box-2.png';
import giftBox3 from '../assets/gift-box-3.png';

const allProducts = [
  { id: 1, name: 'Cozy Winter Box', price: 45.00, imageUrl: giftBox1, category: 'comfort' },
  { id: 2, name: 'Festive Delight', price: 60.00, imageUrl: giftBox2, category: 'foodie' },
  { id: 3, name: 'Classic Christmas', price: 38.50, imageUrl: giftBox3, category: 'classic' },
  { id: 4, name: 'Hot Cocoa Kit', price: 25.00, imageUrl: giftBox1, category: 'foodie' }, // Under $30
  { id: 5, name: 'Mini Santa Sack', price: 15.00, imageUrl: giftBox2, category: 'classic' }, // Under $30
  { id: 6, name: 'Premium Pine Box', price: 70.00, imageUrl: giftBox3, category: 'comfort' },
];

const Products = () => {
  const [filter, setFilter] = useState('all');

  const filteredItems = allProducts.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'under30') return item.price < 30;
    return item.category === filter;
  });

  return (
    <div className={styles.pageContainer}>
      <div className={styles.headerSection}>
        <h1>Find the Perfect Gift</h1>
        <div className={styles.filterBar}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >All</button>
          <button 
            className={`${styles.filterBtn} ${filter === 'foodie' ? styles.active : ''}`}
            onClick={() => setFilter('foodie')}
          >Foodie</button>
          <button 
            className={`${styles.filterBtn} ${filter === 'comfort' ? styles.active : ''}`}
            onClick={() => setFilter('comfort')}
          >Comfort</button>
          <button 
            className={`${styles.filterBtn} ${filter === 'under30' ? styles.active : ''}`}
            onClick={() => setFilter('under30')}
          >Under $30</button>
        </div>
      </div>

      <div className={styles.grid}>
        {filteredItems.map(product => (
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