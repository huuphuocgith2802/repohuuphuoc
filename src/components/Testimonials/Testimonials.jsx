import { Quote } from 'lucide-react';
import styles from './Testimonials.module.scss';

const TESTIMONIAL_ITEMS = [
  {
    id: 't1',
    quote:
      'Resend transformed our email infrastructure. We migrated 40+ transactional templates in an afternoon and cut p95 delivery latency in half.',
    author: 'Guillermo Rauch',
    role: 'CEO, Vercel',
    initials: 'GR',
    accent: 'cyan',
  },
  {
    id: 't2',
    quote:
      'Writing templates with React Email instead of nested HTML tables feels like stepping out of the stone age. Our team finally ships templates fast.',
    author: 'Paul Copplestone',
    role: 'CEO, Supabase',
    initials: 'PC',
    accent: 'emerald',
  },
  {
    id: 't3',
    quote:
      'Test mode and granular webhook logs saved us days of debugging. Simulating bounces and complaints directly from the SDK is brilliant.',
    author: 'Thomas Paul Mann',
    role: 'CEO, Raycast',
    initials: 'TM',
    accent: 'rose',
  },
  {
    id: 't4',
    quote:
      'Our onboarding and magic-link emails land in the primary inbox consistently. The DX is unmatched compared to legacy SMTP providers.',
    author: 'Peer Richelsen',
    role: 'Co-CEO, Cal.com',
    initials: 'PR',
    accent: 'violet',
  },
  {
    id: 't5',
    quote:
      'Moving both transactional and product broadcasts into one clean API simplified our entire notification stack. Setup took under ten minutes.',
    author: 'Steven Tey',
    role: 'Founder, Dub',
    initials: 'ST',
    accent: 'amber',
  },
  {
    id: 't6',
    quote:
      'Every detail of the Resend dashboard—from DNS verification to webhook replay—shows deep care for how developers actually work.',
    author: 'James Perkins',
    role: 'Co-founder, Payload',
    initials: 'JP',
    accent: 'blue',
  },
];

function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.testimonials__container}>
        <header className={styles.testimonials__header}>
          <span className={styles.testimonials__eyebrow}>Everything in your control</span>
          <h2 className={styles.testimonials__title}>Loved by engineering teams</h2>
          <p className={styles.testimonials__subtitle}>
            Founders and engineers switch to Resend for predictable deliverability, modern SDKs,
            and clean observability.
          </p>
        </header>

        <div className={styles.testimonials__grid}>
          {TESTIMONIAL_ITEMS.map((item) => (
            <article
              key={item.id}
              className={styles.testimonials__card}
              onMouseMove={handleSpotlightMove}
            >
              <div className={styles.testimonials__top}>
                <Quote size={18} className={styles['testimonials__quote-mark']} aria-hidden="true" />
                <blockquote className={styles.testimonials__quote}>
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className={styles.testimonials__author}>
                <span
                  className={`${styles.testimonials__avatar} ${
                    styles[`testimonials__avatar--${item.accent}`]
                  }`}
                  aria-hidden="true"
                >
                  {item.initials}
                </span>
                <div className={styles.testimonials__meta}>
                  <strong className={styles.testimonials__name}>{item.author}</strong>
                  <span className={styles.testimonials__role}>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
