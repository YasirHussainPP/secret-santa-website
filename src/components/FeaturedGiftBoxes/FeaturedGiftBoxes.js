import React from 'react';
import GiftBoxCard from '../GiftBoxCard/GiftBoxCard';
import styles from './FeaturedGiftBoxes.module.css';

// Import images
import giftBox1 from '../../assets/gift-box-1.png';
import giftBox2 from '../../assets/gift-box-2.png';
import giftBox3 from '../../assets/gift-box-3.png';

const featuredBoxes = [
  { id: 1, name: 'Cozy Winter Box', price: 45.00, imageUrl: giftBox1 },
  { id: 2, name: 'Festive Delight Box', price: 60.00, imageUrl: giftBox2 },
  { id: 3, name: 'Classic Christmas Box', price: 38.50, imageUrl: giftBox3 },
  { id: 4, name: 'Holly Jolly Surprise', price: 52.00, imageUrl: giftBox1 },
  { id: 5, name: 'Secret Santa Treat', price: 30.00, imageUrl: giftBox2 },
  { id: 6, name: 'Joyful Gifting Box', price: 70.00, imageUrl: giftBox3 },
];

const FeaturedGiftBoxes = () => {
  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Our Featured Gift Boxes</h2>
      <div className={styles.grid}>
        {featuredBoxes.map(box => (
          <GiftBoxCard
            key={box.id}
            imageUrl={box.imageUrl}
            name={box.name}
            price={box.price}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedGiftBoxes;