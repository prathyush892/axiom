import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = ['Work', 'Services', 'Process', 'About', 'Contact'];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [time,       setTime]       = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-CA', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <button className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className={styles.logoText}>AXIOM</span>
          <span className={styles.logoDot} />
        </button>

        <div className={styles.center}>
          {navLinks.map((link) => (
            <button key={link} className={styles.navLink} onClick={() => scrollTo(link)}>
              {link}
            </button>
          ))}
        </div>

        <div className={styles.right}>
          <div className={styles.time}>{time}</div>
          <button className={styles.cta} onClick={() => scrollTo('Contact')}>
            Start a Project
          </button>
          <button className={`${styles.burger} ${menuOpen ? styles.open : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ''}`}>
        <div className={styles.mobileLinks}>
          {navLinks.map((link, i) => (
            <button
              key={link}
              className={styles.mobileLink}
              onClick={() => scrollTo(link)}
              style={{ transitionDelay: menuOpen ? `${i * 0.07}s` : '0s' }}
            >
              <span className={styles.mobileLinkNum}>0{i + 1}</span>
              {link}
            </button>
          ))}
        </div>
        <div className={styles.mobileFooter}>
          <div className={styles.mobileTag}>Toronto · Est. 2012</div>
          <button className={styles.mobileCta} onClick={() => scrollTo('Contact')}>
            hello@axiomstudio.co
          </button>
        </div>
      </div>
    </>
  );
}
