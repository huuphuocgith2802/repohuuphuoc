import { ChevronRight } from 'lucide-react';
import styles from './CTA.module.scss';

export default function CTA() {
  return (
    <section id="get-started" className={styles.cta}>
      <div className={styles.cta__glow} aria-hidden="true" />
      <div className={styles.cta__container}>
        <h2 className={styles.cta__title}>
          Email reimagined.
          <br />
          Available today.
        </h2>
        <p className={styles.cta__subtitle}>
          Send your first email in minutes. Free up to 3,000 emails per month.
        </p>

        <div className={styles.cta__actions}>
          <a href="#demo" className={styles['cta__button--primary']}>
            <span>Get Started</span>
            <ChevronRight size={16} />
          </a>
          <a href="#footer" className={styles['cta__button--secondary']}>
            <span>Contact Us</span>
            <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
