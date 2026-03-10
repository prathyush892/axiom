import React, { useState } from 'react';
import { works } from '../../data/axiomData';
import styles from './Work.module.css';

export default function Work() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="work" className={styles.section}>
      <div className={styles.header}>
        <div className="tag reveal" data-delay="0">Selected Work</div>
        <h2 className={`${styles.heading} reveal`} data-delay="100">
          Recent<br />
          <span className={styles.headingOutline}>Projects</span>
        </h2>
        <p className={`${styles.headingDesc} reveal`} data-delay="200">
          A curated selection of brand and digital work from the past two years.
        </p>
      </div>

      <div className={styles.list}>
        {works.map((work, i) => (
          <div
            key={work.num}
            className={`${styles.item} ${hovered !== null && hovered !== i ? styles.dimmed : ''}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            data-cursor
          >
            {/* Number */}
            <div className={styles.num}>{work.num}</div>

            {/* Main info */}
            <div className={styles.info}>
              <h3 className={styles.title}>{work.title}</h3>
              <p className={styles.desc}>{work.desc}</p>
            </div>

            {/* Category */}
            <div className={styles.category}>{work.category}</div>

            {/* Year */}
            <div className={styles.year}>{work.year}</div>

            {/* Tags */}
            <div className={styles.tags}>
              {work.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>

            {/* Arrow */}
            <div className={styles.arrow}>→</div>

            {/* Hover color block */}
            <div
              className={styles.colorBlock}
              style={{ background: work.color }}
            >
              <span style={{ color: work.accent }} className={styles.colorTitle}>
                {work.title}
              </span>
            </div>

            {/* Full-width line */}
            <div className={styles.line} />
          </div>
        ))}
      </div>

      <div className={`${styles.footer} reveal`} data-delay="100">
        <button className={styles.allWork}>
          View All Projects
          <span className={styles.allArrow}>→</span>
        </button>
        <div className={styles.footerNote}>87+ brands launched since 2012</div>
      </div>
    </section>
  );
}
