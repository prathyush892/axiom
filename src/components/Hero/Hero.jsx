import React, { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

function splitChars(text) {
  return text.split('').map((char, i) => (
    <span key={i} className="char">
      <span className="char-inner" style={{ transitionDelay: `${i * 0.035}s` }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    </span>
  ));
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
      document.querySelectorAll('.char-inner').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 35 + 200);
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero} ref={heroRef}>
      {/* Background grid */}
      <div className={styles.grid} />

      {/* Floating orb */}
      <div
        className={styles.orb}
        style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
      />

      {/* Top meta row */}
      <div className={`${styles.meta} ${loaded ? styles.metaVisible : ''}`}>
        <div className={styles.metaItem}>
          <span className={styles.metaDot} />
          Toronto, Canada
        </div>
        <div className={styles.metaItem}>Creative Studio — Est. 2012</div>
        <div className={styles.metaItem}>Available for 2025 projects</div>
      </div>

      {/* Main headline */}
      <div className={styles.headlineWrap}>
        <div className={styles.headlineRow}>
          <h1 className={styles.headline}>
            {splitChars('WE BUILD')}
          </h1>
        </div>
        <div className={styles.headlineRow2}>
          <div className={styles.headlineOutline}>
            {splitChars('BRANDS')}
          </div>
          <div className={styles.headlineSub}>
            <p className={`${styles.subText} ${loaded ? styles.subVisible : ''}`}>
              Axiom is a creative studio specialising in brand strategy, visual identity, and digital experiences that move people.
            </p>
          </div>
        </div>
        <div className={styles.headlineRow}>
          <h1 className={styles.headline}>
            {splitChars('THAT LAST')}
          </h1>
          <div className={`${styles.badge} ${loaded ? styles.badgeVisible : ''}`}>
            <span className={styles.badgeSpin}>★ AWARD WINNING ★ CREATIVE ★ STUDIO ★ </span>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className={`${styles.bottomRow} ${loaded ? styles.bottomVisible : ''}`}>
        <button className={styles.scrollCta} onClick={scrollToWork}>
          <span className={styles.scrollCtaText}>View Our Work</span>
          <span className={styles.scrollArrow}>↓</span>
        </button>
        <div className={styles.stats}>
          <div className={styles.statItem}><span>87+</span> Brands</div>
          <div className={styles.statItem}><span>12</span> Years</div>
          <div className={styles.statItem}><span>24</span> Awards</div>
        </div>
      </div>

      {/* Diagonal line decoration */}
      <div className={`${styles.diag} ${loaded ? styles.diagVisible : ''}`} />
    </section>
  );
}
