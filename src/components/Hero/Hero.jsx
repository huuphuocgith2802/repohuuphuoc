import { ChevronRight, Sparkles } from 'lucide-react';
import styles from './Hero.module.scss';

const CUBE_TILES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.hero__backdrop} aria-hidden="true" />

      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <a href="#demo" className={styles.hero__badge}>
            <span className={styles['hero__badge-tag']}>
              <Sparkles size={11} />
              New
            </span>
            <span className={styles['hero__badge-text']}>
              Templates 2.0 &amp; Inbound Emails
            </span>
            <ChevronRight size={14} className={styles['hero__badge-arrow']} />
          </a>

          <h1 className={styles.hero__title}>Email for developers</h1>

          <p className={styles.hero__subtitle}>
            The best way to reach humans instead of spam folders. Deliver transactional and
            marketing emails at scale.
          </p>

          <div className={styles.hero__actions}>
            <a href="#get-started" className={styles['hero__cta--primary']}>
              <span>Get Started</span>
              <ChevronRight size={16} />
            </a>
            <a href="#demo" className={styles['hero__cta--secondary']}>
              <span>Documentation</span>
              <ChevronRight size={16} />
            </a>
          </div>

          <p className={styles.hero__note}>
            Free up to 3,000 emails/month &middot; No credit card required
          </p>
        </div>

        <div className={styles.hero__visual} aria-hidden="true">
          <div className={styles.hero__glow} />
          <div className={styles.hero__stage}>
            <div className={styles.hero__cube}>
              <div className={`${styles.hero__face} ${styles['hero__face--top']}`}>
                {CUBE_TILES.map((tile) => (
                  <span key={`top-${tile}`} className={styles.hero__tile} />
                ))}
              </div>
              <div className={`${styles.hero__face} ${styles['hero__face--left']}`}>
                {CUBE_TILES.map((tile) => (
                  <span key={`left-${tile}`} className={styles.hero__tile} />
                ))}
              </div>
              <div className={`${styles.hero__face} ${styles['hero__face--right']}`}>
                {CUBE_TILES.map((tile) => (
                  <span key={`right-${tile}`} className={styles.hero__tile} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
