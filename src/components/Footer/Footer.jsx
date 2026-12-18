import { Github, Twitter, Linkedin, Youtube } from 'lucide-react';
import styles from './Footer.module.scss';

const FOOTER_COLUMNS = [
  {
    title: 'Documentation',
    links: [
      { label: 'Getting Started', href: '#demo' },
      { label: 'API Reference', href: '#demo' },
      { label: 'React Email', href: '#demo' },
      { label: 'SDKs', href: '#demo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Changelog', href: '#features' },
      { label: 'Pricing', href: '#get-started' },
      { label: 'Security', href: '#features' },
      { label: 'Status', href: '#footer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#trusted' },
      { label: 'Blog', href: '#features' },
      { label: 'Customers', href: '#testimonials' },
      { label: 'Brand', href: '#hero' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Acceptable Use', href: '#footer' },
      { label: 'Privacy Policy', href: '#footer' },
      { label: 'Terms of Service', href: '#footer' },
      { label: 'DPA', href: '#footer' },
    ],
  },
];

const COMPLIANCE_BADGES = ['SOC 2 Type II', 'GDPR', 'ISO 27001'];

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__grid}>
          <div className={styles.footer__brand}>
            <a href="#hero" className={styles.footer__logo}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" />
                <path
                  d="M7.5 7.5h5.2c1.9 0 3.1 1.1 3.1 2.7 0 1.3-.8 2.2-2.1 2.5l2.3 3.8h-2.3l-2-3.4H9.6v3.4H7.5V7.5zm2.1 1.7v2.3h2.9c.8 0 1.3-.4 1.3-1.15 0-.75-.5-1.15-1.3-1.15H9.6z"
                  fill="#000000"
                />
              </svg>
              <span>Resend</span>
            </a>

            <p className={styles.footer__address}>
              2261 Market Street #5039
              <br />
              San Francisco, CA 94114
            </p>

            <div className={styles.footer__status}>
              <span className={styles['footer__status-dot']} aria-hidden="true" />
              <span>All systems normal &middot; 99.99%</span>
            </div>

            <div className={styles.footer__socials}>
              <a href="#footer" className={styles['footer__social-link']} aria-label="GitHub">
                <Github size={16} />
              </a>
              <a href="#footer" className={styles['footer__social-link']} aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#footer" className={styles['footer__social-link']} aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#footer" className={styles['footer__social-link']} aria-label="YouTube">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          <div className={styles.footer__columns}>
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className={styles.footer__column}>
                <h3 className={styles['footer__column-title']}>{col.title}</h3>
                <ul className={styles['footer__column-list']}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.footer__link}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            &copy; 2026 Resend Clone &mdash; Built with React, Vite &amp; SCSS Modules
          </p>

          <ul className={styles.footer__compliance} aria-label="Compliance certifications">
            {COMPLIANCE_BADGES.map((badge) => (
              <li key={badge} className={styles['footer__compliance-badge']}>
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
