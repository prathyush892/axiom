import React, { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (email) { setSent(true); }
  };

  return (
    <section id="contact" className={styles.section}>
      {/* Big heading */}
      <div className={styles.bigCta}>
        <div className="tag reveal">Get In Touch</div>
        <h2 className={`${styles.heading} reveal`} data-delay="100">
          Let's Build<br />
          <span className={styles.headingOutline}>Something</span><br />
          Great.
        </h2>
      </div>

      <div className={styles.body}>
        {/* Left — form */}
        <div className={`${styles.formCol} reveal`} data-delay="200">
          <p className={styles.formDesc}>
            Tell us about your project and we'll get back to you within 24 hours with a custom proposal.
          </p>

          {sent ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <div>
                <div className={styles.successTitle}>Message received!</div>
                <div className={styles.successSub}>We'll be in touch within 24 hours.</div>
              </div>
            </div>
          ) : (
            <div className={styles.form}>
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Your Name</label>
                  <input className={styles.input} type="text" placeholder="Alex Johnson" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Company</label>
                  <input className={styles.input} type="text" placeholder="Acme Inc." />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Email Address</label>
                <input
                  className={styles.input}
                  type="email"
                  placeholder="hello@yourcompany.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Project Type</label>
                <div className={styles.pills}>
                  {['Brand Strategy', 'Visual Identity', 'Web Design', 'Full Project'].map(p => (
                    <button key={p} className={styles.pill}>{p}</button>
                  ))}
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Tell Us More</label>
                <textarea className={styles.textarea} rows={4} placeholder="Tell us about your brand, timeline, and what you're looking to achieve..." />
              </div>
              <button className={styles.submitBtn} onClick={handleSubmit}>
                Send Message
                <span className={styles.submitArrow}>→</span>
              </button>
            </div>
          )}
        </div>

        {/* Right — contact info */}
        <div className={`${styles.infoCol} reveal-right`} data-delay="300">
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Email</div>
            <a href="mailto:hello@axiomstudio.co" className={styles.infoValue}>
              hello@axiomstudio.co
            </a>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Studio</div>
            <div className={styles.infoValue}>Toronto, Ontario<br />Canada</div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Social</div>
            <div className={styles.socialLinks}>
              {['Instagram', 'LinkedIn', 'Twitter', 'Dribbble'].map(s => (
                <a key={s} href="/" className={styles.socialLink}>{s} ↗</a>
              ))}
            </div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Availability</div>
            <div className={styles.availability}>
              <span className={styles.availDot} />
              Open for projects — Q1 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
