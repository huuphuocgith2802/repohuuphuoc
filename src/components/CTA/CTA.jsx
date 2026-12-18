import { ChevronRight } from 'lucide-react';
import styles from './CTA.module.scss';

export default function CTA() {
  return (
    <section id="get-started" className={styles.cta}>
      <div className={styles.cta__grid} aria-hidden="true" />
      <div className={styles.cta__horizon} aria-hidden="true" />
      <div className={styles.cta__glow} aria-hidden="true" />

      <div className={styles.cta__container}>
        <span className={styles.cta__eyebrow}>Start Shipping</span>
        <h2 className={styles.cta__title}>
          Email reimagined.
          <br />
          <em className={styles['cta__title-em']}>Available today.</em>
        </h2>
        <p className={styles.cta__subtitle}>
          Send your first email in minutes. Free up to 3,000 emails per month.
        </p>

        <div className={styles.cta__actions}>
          <a href="#demo" className={styles['cta__button--primary']}>
            <span>Get Started</span>
            <ChevronRight size={16} className={styles.cta__arrow} />
          </a>
          <a href="#footer" className={styles['cta__button--secondary']}>
            <span>Contact Us</span>
            <ChevronRight size={16} className={styles.cta__arrow} />
          </a>
        </div>
      </div>
    </section>
  );
}
