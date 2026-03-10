import React, { useState, useEffect } from 'react';
import { testimonials } from '../../data/axiomData';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[active];

  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        {/* Left label */}
        <div className={styles.labelCol}>
          <div className="tag">Client Love</div>
          <div className={styles.rotatedText}>TESTIMONIALS</div>
        </div>

        {/* Center quote */}
        <div className={styles.quoteCol}>
          <div className={styles.quoteIcon}>"</div>
          <div key={active} className={styles.quoteText}>
            {t.quote}
          </div>
          <div className={styles.author}>
            <div className={styles.authorAvatar}>{t.initial}</div>
            <div>
              <div className={styles.authorName}>{t.name}</div>
              <div className={styles.authorRole}>{t.role}</div>
            </div>
          </div>
          {/* Dots */}
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${active === i ? styles.dotActive : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>

        {/* Right — big number */}
        <div className={styles.rightCol}>
          <div className={styles.bigNum}>
            0{active + 1}<span>/ 0{testimonials.length}</span>
          </div>
          <div className={styles.clientList}>
            {testimonials.map((t2, i) => (
              <button
                key={i}
                className={`${styles.clientItem} ${active === i ? styles.clientActive : ''}`}
                onClick={() => setActive(i)}
              >
                {t2.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
