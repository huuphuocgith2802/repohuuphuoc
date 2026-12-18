import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Zap, Code2, Send, ShieldCheck } from 'lucide-react';
import styles from './Header.module.scss';

const FEATURE_ITEMS = [
  {
    id: 'transactional',
    title: 'Transactional Emails',
    description: 'Send critical account and order emails with sub-second API latency.',
    href: '#demo',
    icon: Zap,
  },
  {
    id: 'react-email',
    title: 'React Email',
    description: 'Build responsive templates using modern React components instead of tables.',
    href: '#demo',
    icon: Code2,
  },
  {
    id: 'broadcasts',
    title: 'Broadcasts & Audiences',
    description: 'Manage segments and send product updates with built-in analytics.',
    href: '#features',
    icon: Send,
  },
  {
    id: 'deliverability',
    title: 'Deliverability Insights',
    description: 'Proactive blocklist monitoring, dedicated IPs, and automated DNS checks.',
    href: '#features',
    icon: ShieldCheck,
  },
];

const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Customers', href: '#testimonials' },
  { label: 'Docs', href: '#demo' },
  { label: 'Pricing', href: '#get-started' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  const closeMenus = () => {
    setIsDropdownOpen(false);
    setIsDrawerOpen(false);
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles['header--scrolled'] : ''}`}>
        <div className={styles.header__container}>
          <a href="#hero" className={styles.header__brand} onClick={closeMenus} aria-label="Resend Home">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" />
              <path
                d="M7.5 7.5h5.2c1.9 0 3.1 1.1 3.1 2.7 0 1.3-.8 2.2-2.1 2.5l2.3 3.8h-2.3l-2-3.4H9.6v3.4H7.5V7.5zm2.1 1.7v2.3h2.9c.8 0 1.3-.4 1.3-1.15 0-.75-.5-1.15-1.3-1.15H9.6z"
                fill="#000000"
              />
            </svg>
            <span className={styles['header__brand-name']}>Resend</span>
          </a>

          <nav className={styles.header__nav} aria-label="Primary Navigation">
            <div className={styles.header__dropdown} ref={dropdownRef}>
              <button
                type="button"
                className={styles.header__trigger}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
              >
                <span>Features</span>
                <ChevronDown
                  size={14}
                  className={`${styles.header__chevron} ${
                    isDropdownOpen ? styles['header__chevron--open'] : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className={styles.header__panel} role="menu">
                  {FEATURE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        className={styles['header__panel-item']}
                        role="menuitem"
                        onClick={closeMenus}
                      >
                        <span className={styles['header__panel-icon']}>
                          <Icon size={16} />
                        </span>
                        <span className={styles['header__panel-copy']}>
                          <span className={styles['header__panel-title']}>{item.title}</span>
                          <span className={styles['header__panel-desc']}>{item.description}</span>
                        </span>
                      </a>
                    );
                  })}
                  <div className={styles['header__panel-footer']}>
                    <span className={styles['header__panel-dot']} aria-hidden="true" />
                    <span>All APIs Operational &middot; 99.99% uptime</span>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.header__link}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.header__actions}>
            <a href="#get-started" className={styles['header__cta--ghost']}>
              Sign in
            </a>
            <a href="#get-started" className={styles['header__cta--primary']}>
              Get Started
            </a>
          </div>

          <button
            type="button"
            className={styles.header__toggle}
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
          >
            {isDrawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={styles.header__progress} aria-hidden="true">
          <span
            className={styles['header__progress-bar']}
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {isDrawerOpen && (
        <div className={styles.header__drawer} role="dialog" aria-label="Mobile Navigation">
          <div className={styles['header__drawer-inner']}>
            <span className={styles['header__drawer-label']}>Features</span>
            <div className={styles['header__drawer-grid']}>
              {FEATURE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={styles['header__drawer-card']}
                    onClick={closeMenus}
                  >
                    <Icon size={16} />
                    <span>{item.title}</span>
                  </a>
                );
              })}
            </div>

            <div className={styles['header__drawer-links']}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={styles['header__drawer-link']}
                  onClick={closeMenus}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className={styles['header__drawer-actions']}>
              <a
                href="#get-started"
                className={styles['header__drawer-cta--secondary']}
                onClick={closeMenus}
              >
                Sign in
              </a>
              <a
                href="#get-started"
                className={styles['header__drawer-cta--primary']}
                onClick={closeMenus}
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
