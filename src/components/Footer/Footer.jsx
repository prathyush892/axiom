import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>AXIOM<span>.</span></div>
          <div className={styles.tagline}>Creative Studio — Toronto</div>
        </div>
        <div className={styles.links}>
          {['Work', 'Services', 'Process', 'Contact'].map(l => (
            <button key={l} className={styles.link}
              onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.marqueeStrip}>
        <div className={styles.marqueeLine}>
          {'AXIOM · CREATIVE · STUDIO · TORONTO · 2025 · '.repeat(8)}
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copy}>© 2025 Axiom Creative Studio. All rights reserved.</div>
        <div className={styles.built}>
          Built with React by <span>Prathyush Prathipati</span>
        </div>
        <button className={styles.toTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
