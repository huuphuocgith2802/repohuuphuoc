import { useState } from 'react';
import {
  FlaskConical,
  Webhook,
  ShieldCheck,
  Globe,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
} from 'lucide-react';
import styles from './Features.module.scss';

const TEST_SCENARIOS = [
  {
    id: 'delivered',
    address: 'delivered@resend.dev',
    status: 'Delivered',
    tone: 'emerald',
    code: '250 2.0.0 OK · 38ms',
    log: 'email.delivered -> Inbox placement verified',
  },
  {
    id: 'bounced',
    address: 'bounced@resend.dev',
    status: 'Bounced',
    tone: 'amber',
    code: '550 5.1.1 · 44ms',
    log: 'email.bounced -> User unknown (suppressed)',
  },
  {
    id: 'complained',
    address: 'complained@resend.dev',
    status: 'Complained',
    tone: 'rose',
    code: 'FBL Logged · 41ms',
    log: 'email.complained -> Auto-unsubscribe triggered',
  },
];

const WEBHOOK_EVENTS = [
  {
    id: 'email.sent',
    payload: `{
  "type": "email.sent",
  "created_at": "2026-12-18T09:07:12Z",
  "data": { "email_id": "49a3999c-0ce1", "to": ["dev@acme.com"] }
}`,
  },
  {
    id: 'email.delivered',
    payload: `{
  "type": "email.delivered",
  "created_at": "2026-12-18T09:07:13Z",
  "data": { "smtp": "250 2.0.0 OK", "region": "us-east-1" }
}`,
  },
  {
    id: 'email.opened',
    payload: `{
  "type": "email.opened",
  "created_at": "2026-12-18T09:11:44Z",
  "data": { "client": "Apple Mail", "os": "macOS" }
}`,
  },
  {
    id: 'email.bounced',
    payload: `{
  "type": "email.bounced",
  "created_at": "2026-12-18T09:14:03Z",
  "data": { "bounce_type": "Permanent", "code": "550 5.1.1" }
}`,
  },
];

const TONE_ICONS = {
  emerald: CheckCircle2,
  amber: AlertTriangle,
  rose: ShieldAlert,
};

const EDGE_REGIONS = [
  { code: 'us-east-1', latency: '28ms' },
  { code: 'eu-west-1', latency: '34ms' },
  { code: 'ap-northeast-1', latency: '41ms' },
];

export default function Features() {
  const [scenarioId, setScenarioId] = useState(TEST_SCENARIOS[0].id);
  const [webhookId, setWebhookId] = useState(WEBHOOK_EVENTS[0].id);

  const activeScenario =
    TEST_SCENARIOS.find((item) => item.id === scenarioId) || TEST_SCENARIOS[0];
  const activeWebhook =
    WEBHOOK_EVENTS.find((item) => item.id === webhookId) || WEBHOOK_EVENTS[0];
  const StatusIcon = TONE_ICONS[activeScenario.tone];

  return (
    <section id="features" className={styles.features}>
      <div className={styles.features__container}>
        <header className={styles.features__header}>
          <span className={styles.features__eyebrow}>Developer Experience</span>
          <h2 className={styles.features__title}>First-class developer experience</h2>
          <p className={styles.features__subtitle}>
            Everything you need to send, debug, and scale transactional and marketing emails in one
            unified Bento architecture.
          </p>
        </header>

        <div className={styles.features__bento}>
          {/* Bento Card 1 (Span 3): Test Mode */}
          <article className={`${styles.features__card} ${styles['features__card--wide']}`}>
            <div className={styles.features__preview}>
              <div className={styles.features__tabs} role="tablist" aria-label="Test addresses">
                {TEST_SCENARIOS.map((item) => {
                  const isActive = item.id === activeScenario.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`${styles.features__tab} ${
                        isActive ? styles['features__tab--active'] : ''
                      }`}
                      onClick={() => setScenarioId(item.id)}
                    >
                      {item.address}
                    </button>
                  );
                })}
              </div>

              <div className={styles.features__console}>
                <div className={styles['features__console-top']}>
                  <span
                    className={`${styles.features__status} ${
                      styles[`features__status--${activeScenario.tone}`]
                    }`}
                  >
                    <StatusIcon size={13} />
                    <span>{activeScenario.status}</span>
                  </span>
                  <span className={styles['features__console-meta']}>{activeScenario.code}</span>
                </div>
                <p className={styles['features__console-log']}>{activeScenario.log}</p>
              </div>
            </div>

            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <FlaskConical size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Test Mode</h3>
              <p className={styles['features__card-desc']}>
                Simulate delivered, bounced, and complaint states without risking real domain
                reputation.
              </p>
            </div>
          </article>

          {/* Bento Card 2 (Span 3): Modular Webhooks */}
          <article className={`${styles.features__card} ${styles['features__card--wide']}`}>
            <div className={styles.features__preview}>
              <div className={styles.features__tabs} role="tablist" aria-label="Webhook events">
                {WEBHOOK_EVENTS.map((ev) => {
                  const isActive = ev.id === activeWebhook.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`${styles.features__tab} ${
                        isActive ? styles['features__tab--active'] : ''
                      }`}
                      onClick={() => setWebhookId(ev.id)}
                    >
                      {ev.id}
                    </button>
                  );
                })}
              </div>

              <div className={styles.features__console}>
                <div className={styles['features__console-top']}>
                  <span className={styles['features__console-meta']}>
                    POST /webhooks/resend
                  </span>
                  <span className={`${styles.features__status} ${styles['features__status--emerald']}`}>
                    200 OK
                  </span>
                </div>
                <pre className={styles.features__json}>
                  <code>{activeWebhook.payload}</code>
                </pre>
              </div>
            </div>

            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <Webhook size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Modular Webhooks</h3>
              <p className={styles['features__card-desc']}>
                Receive real-time signed JSON payloads whenever emails are sent, delivered, opened,
                or bounced.
              </p>
            </div>
          </article>

          {/* Bento Card 3 (Span 2): Deliverability & Auth */}
          <article className={`${styles.features__card} ${styles['features__card--compact']}`}>
            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <ShieldCheck size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Reach humans, not spam</h3>
              <p className={styles['features__card-desc']}>
                Automated SPF, DKIM 2048-bit, DMARC, BIMI brand logos, and proactive blocklist
                monitoring.
              </p>
              <div className={styles.features__pills}>
                <span className={styles['features__pill--verified']}>SPF Verified</span>
                <span className={styles['features__pill--verified']}>DKIM 2048</span>
                <span className={styles['features__pill--verified']}>DMARC</span>
                <span className={styles['features__pill--verified']}>BIMI</span>
              </div>
            </div>
          </article>

          {/* Bento Card 4 (Span 2): Multi-Region Edge */}
          <article className={`${styles.features__card} ${styles['features__card--compact']}`}>
            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <Globe size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Multi-Region &amp; Dedicated IPs</h3>
              <p className={styles['features__card-desc']}>
                Globally distributed edge relays with automated IP warm-up for predictable speed.
              </p>
              <ul className={styles.features__regions}>
                {EDGE_REGIONS.map((region) => (
                  <li key={region.code} className={styles['features__region-row']}>
                    <span>{region.code}</span>
                    <strong>{region.latency}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Bento Card 5 (Span 2): Broadcasts & Analytics */}
          <article className={`${styles.features__card} ${styles['features__card--compact']}`}>
            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <BarChart3 size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Broadcasts &amp; Analytics</h3>
              <p className={styles['features__card-desc']}>
                Segment contacts effortlessly and track inbox placement with clean live charts.
              </p>
              <div className={styles.features__sparkline}>
                <div className={styles['features__sparkline-meta']}>
                  <span>99.8% Inbox</span>
                  <span>48.2% Open</span>
                </div>
                <svg viewBox="0 0 220 56" className={styles['features__sparkline-svg']} aria-hidden="true">
                  <defs>
                    <linearGradient id="bentoSpark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 44 L 40 36 L 76 39 L 112 24 L 148 28 L 184 14 L 216 8 L 216 54 L 4 54 Z"
                    fill="url(#bentoSpark)"
                  />
                  <path
                    d="M 4 44 L 40 36 L 76 39 L 112 24 L 148 28 L 184 14 L 216 8"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
