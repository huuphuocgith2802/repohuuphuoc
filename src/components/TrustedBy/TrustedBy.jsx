import styles from './TrustedBy.module.scss';

const PARTNER_LOGOS = [
  { id: 'supabase', name: 'Supabase' },
  { id: 'raycast', name: 'Raycast' },
  { id: 'replit', name: 'Replit' },
  { id: 'vercel', name: 'Vercel' },
  { id: 'payload', name: 'Payload' },
  { id: 'gumroad', name: 'Gumroad' },
  { id: 'dub', name: 'Dub' },
  { id: 'cal', name: 'Cal.com' },
  { id: 'linear', name: 'Linear' },
  { id: 'mintlify', name: 'Mintlify' },
  { id: 'fey', name: 'Fey' },
  { id: 'loops', name: 'Loops' },
];

function PartnerMark({ id }) {
  if (id === 'supabase') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M13.3 21.4c-.5.6-1.5.3-1.5-.5v-7.5h7.4c1 0 1.6 1.1 1 1.9l-6.9 6.1zM10.7 2.6c.5-.6 1.5-.3 1.5.5v7.5H4.8c-1 0-1.6-1.1-1-1.9l6.9-6.1z" />
      </svg>
    );
  }

  if (id === 'vercel') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M12 4L22 20H2L12 4z" />
      </svg>
    );
  }

  if (id === 'raycast') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 19L19 5M5 12l7-7M12 19l7-7" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'linear') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M6 14l8-8M8 18l10-10" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}

export default function TrustedBy() {
  return (
    <section id="trusted" className={styles.trusted}>
      <div className={styles.trusted__container}>
        <p className={styles.trusted__eyebrow}>
          Companies of all sizes trust Resend to deliver their most important emails.
        </p>

        <ul className={styles.trusted__grid}>
          {PARTNER_LOGOS.map((company) => (
            <li key={company.id} className={styles.trusted__item}>
              <PartnerMark id={company.id} />
              <span className={styles.trusted__name}>{company.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
