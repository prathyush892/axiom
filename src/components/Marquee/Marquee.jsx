import React from 'react';
import { marqueeItems } from '../../data/axiomData';
import styles from './Marquee.module.css';

const doubled = [...marqueeItems, ...marqueeItems];

export default function Marquee() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <div key={i} className={styles.item}>
            <span>{item}</span>
            <span className={styles.sep}>✦</span>
          </div>
        ))}
      </div>
      <div className={styles.track2}>
        {doubled.map((item, i) => (
          <div key={i} className={styles.item}>
            <span>{item}</span>
            <span className={styles.sep}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
