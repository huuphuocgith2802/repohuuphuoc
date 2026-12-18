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
  switch (id) {
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M13.3 21.4c-.5.6-1.5.3-1.5-.5v-7.5h7.4c1 0 1.6 1.1 1 1.9l-6.9 6.1zM10.7 2.6c.5-.6 1.5-.3 1.5.5v7.5H4.8c-1 0-1.6-1.1-1-1.9l6.9-6.1z" />
        </svg>
      );
    case 'raycast':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 19L19 5M5 12l7-7M12 19l7-7" strokeLinecap="round" />
        </svg>
      );
    case 'replit':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="7" height="5" rx="1.5" />
          <rect x="12" y="9.5" width="8" height="5" rx="1.5" />
          <rect x="4" y="15" width="7" height="5" rx="1.5" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M12 4L22 20H2L12 4z" />
        </svg>
      );
    case 'payload':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="12 3 20 8 20 16 12 21 4 16 4 8" />
          <path d="M12 3v18" />
        </svg>
      );
    case 'gumroad':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M15 12h-3v3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'dub':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 17H6a4 4 0 010-8h3M15 7h3a4 4 0 010 8h-3M8 12h8" strokeLinecap="round" />
        </svg>
      );
    case 'cal':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="5" width="16" height="15" rx="3" />
          <path d="M8 3v4M16 3v4M4 10h16" strokeLinecap="round" />
        </svg>
      );
    case 'linear':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M6 14l8-8M8 18l10-10" strokeLinecap="round" />
        </svg>
      );
    case 'mintlify':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 19C5 11 11 5 19 5c0 8-6 14-14 14z" strokeLinejoin="round" />
        </svg>
      );
    case 'fey':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 19V5h11M6 12h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="9" cy="12" r="4" />
          <circle cx="15" cy="12" r="4" />
        </svg>
      );
  }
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
