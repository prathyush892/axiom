import React, { useState } from 'react';
import { services } from '../../data/axiomData';
import styles from './Services.module.css';

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className={styles.section}>
      <div className={styles.inner}>
        {/* Left */}
        <div className={styles.left}>
          <div className="tag reveal">What We Do</div>
          <h2 className={`${styles.heading} reveal`} data-delay="100">
            Our<br />
            <span className={styles.outline}>Services</span>
          </h2>
          <p className={`${styles.desc} reveal`} data-delay="200">
            From brand strategy to React development, we handle the full creative spectrum — always in service of your business goals.
          </p>
          <div className={`${styles.imgBlock} reveal`} data-delay="300">
            <div className={styles.imgInner}>
              <div className={styles.imgLabel}>AXIOM STUDIO · TORONTO</div>
              <div className={styles.imgGrid}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} className={styles.imgCell}
                    style={{ background: i === 4 ? 'var(--orange)' : undefined }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — accordion */}
        <div className={styles.right}>
          {services.map((svc, i) => (
            <div
              key={svc.num}
              className={`${styles.item} ${open === i ? styles.itemOpen : ''} reveal`}
              data-delay={`${i * 80}`}
            >
              <button className={styles.itemHeader} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className={styles.itemNum}>{svc.num}</span>
                <span className={styles.itemTitle}>{svc.title}</span>
                <span className={styles.itemToggle}>{open === i ? '−' : '+'}</span>
              </button>
              <div className={styles.itemBody}>
                <p className={styles.itemDesc}>{svc.desc}</p>
                <div className={styles.itemList}>
                  {svc.items.map(item => (
                    <span key={item} className={styles.itemTag}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
