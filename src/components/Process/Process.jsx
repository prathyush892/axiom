import React from 'react';
import { process, stats } from '../../data/axiomData';
import { useCounter } from '../../hooks/useAnimations';
import styles from './Process.module.css';

function StatItem({ value, suffix, label }) {
  const [count, ref] = useCounter(value);
  return (
    <div className={`${styles.statItem} reveal`} ref={ref}>
      <div className={styles.statValue}>{count}{suffix}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

export default function Process() {
  return (
    <>
      {/* STATS BAND */}
      <div className={styles.statsBand}>
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>

      {/* PROCESS */}
      <section id="process" className={styles.section}>
        <div className={styles.header}>
          <div className="tag reveal">How We Work</div>
          <h2 className={`${styles.heading} reveal`} data-delay="100">
            Our Process
          </h2>
        </div>

        <div className={styles.grid}>
          {process.map((step, i) => (
            <div key={step.num} className={`${styles.step} reveal`} data-delay={`${i * 100}`}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepLine} />
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Big quote */}
        <div className={`${styles.quote} reveal`} data-delay="200">
          <div className={styles.quoteText}>
            "Great brands aren't built overnight — they're built with intention, craft, and relentless attention to detail."
          </div>
          <div className={styles.quoteName}>— Axiom Creative Studio</div>
        </div>
      </section>
    </>
  );
}
