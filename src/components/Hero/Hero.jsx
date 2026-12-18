import { useState } from 'react';
import { ChevronRight, Sparkles, ShieldCheck } from 'lucide-react';
import styles from './Hero.module.scss';

const CUBE_TILES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function Hero() {
  const [tilt, setTilt] = useState({ rx: -28, ry: 38 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-28 - ny * 16).toFixed(2)),
      ry: Number((38 + nx * 20).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: -28, ry: 38 });
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.hero__backdrop} aria-hidden="true" />
      <div className={styles.hero__spotlight} aria-hidden="true" />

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

          <h1 className={styles.hero__title}>
            Email for <em className={styles['hero__title-em']}>developers</em>
          </h1>

          <p className={styles.hero__subtitle}>
            The best way to reach humans instead of spam folders. Deliver transactional and
            marketing emails at scale with sub-second API latency.
          </p>

          <div className={styles.hero__actions}>
            <a href="#get-started" className={styles['hero__cta--primary']}>
              <span>Get Started</span>
              <ChevronRight size={16} className={styles['hero__cta-arrow']} />
            </a>
            <a href="#demo" className={styles['hero__cta--secondary']}>
              <span>Documentation</span>
              <ChevronRight size={16} className={styles['hero__cta-arrow']} />
            </a>
          </div>

          <p className={styles.hero__note}>
            Free up to 3,000 emails/month &middot; No credit card required
          </p>
        </div>

        <div
          className={styles.hero__visual}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          aria-hidden="true"
        >
          <div className={styles.hero__glow} />
          <div className={styles.hero__orbit} />

          <div className={styles['hero__pill--top']}>
            <span className={styles['hero__pill-dot']} />
            <span>250 2.0.0 OK &middot; 38ms</span>
          </div>

          <div className={styles['hero__pill--bottom']}>
            <ShieldCheck size={13} className={styles['hero__pill-icon']} />
            <span>99.98% Inbox Placement</span>
          </div>

          <div className={styles.hero__stage}>
            <div
              className={styles.hero__cube}
              style={{ '--rx': `${tilt.rx}deg`, '--ry': `${tilt.ry}deg` }}
            >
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
