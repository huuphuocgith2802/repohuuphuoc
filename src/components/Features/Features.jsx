import { useState } from 'react';
import {
  Layers,
  FlaskConical,
  Webhook,
  ShieldCheck,
  Globe,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Copy,
  Check,
} from 'lucide-react';
import styles from './Features.module.scss';

const TEST_SCENARIOS = [
  {
    id: 'delivered',
    address: 'delivered@resend.dev',
    status: 'Delivered',
    tone: 'emerald',
    code: '250 2.0.0 OK · 38ms',
    events: [
      { time: '09:07:12.104', name: 'email.sent', note: 'Accepted by edge relay' },
      { time: '09:07:12.418', name: 'email.delivered', note: 'Inbox placement verified' },
    ],
  },
  {
    id: 'bounced',
    address: 'bounced@resend.dev',
    status: 'Bounced',
    tone: 'amber',
    code: '550 5.1.1 · 44ms',
    events: [
      { time: '09:08:02.012', name: 'email.sent', note: 'Accepted by edge relay' },
      { time: '09:08:02.389', name: 'email.bounced', note: '550 5.1.1 User unknown' },
    ],
  },
  {
    id: 'complained',
    address: 'complained@resend.dev',
    status: 'Complained',
    tone: 'rose',
    code: 'FBL Logged · 41ms',
    events: [
      { time: '09:09:15.220', name: 'email.delivered', note: 'Delivered to sandbox' },
      { time: '09:09:15.690', name: 'email.complained', note: 'Auto-unsubscribe triggered' },
    ],
  },
];

const WEBHOOK_EVENTS = [
  {
    id: 'email.sent',
    raw: `{
  "type": "email.sent",
  "created_at": "2026-12-18T09:07:12Z",
  "data": { "email_id": "49a3999c-0ce1", "to": ["dev@acme.com"] }
}`,
    lines: [
      [{ t: 'punctuation', v: '{' }],
      [{ t: 'property', v: '  "type"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"email.sent"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "created_at"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"2026-12-18T09:07:12Z"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "email_id"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"49a3999c-0ce1"' }],
      [{ t: 'punctuation', v: '}' }],
    ],
  },
  {
    id: 'email.delivered',
    raw: `{
  "type": "email.delivered",
  "created_at": "2026-12-18T09:07:13Z",
  "data": { "smtp": "250 2.0.0 OK", "region": "us-east-1" }
}`,
    lines: [
      [{ t: 'punctuation', v: '{' }],
      [{ t: 'property', v: '  "type"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"email.delivered"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "smtp"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"250 2.0.0 OK"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "region"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"us-east-1"' }],
      [{ t: 'punctuation', v: '}' }],
    ],
  },
  {
    id: 'email.opened',
    raw: `{
  "type": "email.opened",
  "created_at": "2026-12-18T09:11:44Z",
  "data": { "client": "Apple Mail", "os": "macOS" }
}`,
    lines: [
      [{ t: 'punctuation', v: '{' }],
      [{ t: 'property', v: '  "type"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"email.opened"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "client"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"Apple Mail"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "os"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"macOS"' }],
      [{ t: 'punctuation', v: '}' }],
    ],
  },
  {
    id: 'email.bounced',
    raw: `{
  "type": "email.bounced",
  "created_at": "2026-12-18T09:14:03Z",
  "data": { "bounce_type": "Permanent", "code": "550 5.1.1" }
}`,
    lines: [
      [{ t: 'punctuation', v: '{' }],
      [{ t: 'property', v: '  "type"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"email.bounced"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "bounce_type"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"Permanent"' }, { t: 'punctuation', v: ',' }],
      [{ t: 'property', v: '  "code"' }, { t: 'punctuation', v: ': ' }, { t: 'string', v: '"550 5.1.1"' }],
      [{ t: 'punctuation', v: '}' }],
    ],
  },
];

const TONE_ICONS = {
  emerald: CheckCircle2,
  amber: AlertTriangle,
  rose: ShieldAlert,
};

const DNS_RECORDS = [
  { record: 'SPF · TXT', state: 'Verified' },
  { record: 'DKIM · 2048-bit', state: 'Verified' },
  { record: 'DMARC · p=reject', state: 'Verified' },
  { record: 'BIMI · SVG', state: 'Verified' },
];

const EDGE_REGIONS = [
  { code: 'us-east-1', latency: '28ms', width: '92%' },
  { code: 'eu-west-1', latency: '34ms', width: '78%' },
  { code: 'ap-northeast-1', latency: '41ms', width: '64%' },
];

function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Features() {
  const [scenarioId, setScenarioId] = useState(TEST_SCENARIOS[0].id);
  const [webhookId, setWebhookId] = useState(WEBHOOK_EVENTS[0].id);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  const activeScenario =
    TEST_SCENARIOS.find((item) => item.id === scenarioId) || TEST_SCENARIOS[0];
  const activeWebhook =
    WEBHOOK_EVENTS.find((item) => item.id === webhookId) || WEBHOOK_EVENTS[0];
  const StatusIcon = TONE_ICONS[activeScenario.tone];

  const handleCopyWebhook = async () => {
    try {
      await navigator.clipboard.writeText(activeWebhook.raw);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 1600);
  };

  return (
    <section id="features" className={styles.features}>
      <div className={styles.features__container}>
        <div className={styles['features__icon-tile']} aria-hidden="true">
          <Layers size={22} />
        </div>

        <header className={styles.features__header}>
          <span className={styles.features__eyebrow}>Developer Experience</span>
          <h2 className={styles.features__title}>First-class developer experience</h2>
          <p className={styles.features__subtitle}>
            Everything you need to send, debug, and scale transactional and marketing emails in one
            unified Bento architecture.
          </p>
        </header>

        <div className={styles.features__bento}>
          <article
            className={`${styles.features__card} ${styles['features__card--wide']}`}
            onMouseMove={handleSpotlightMove}
          >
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

                <ul className={styles.features__events}>
                  {activeScenario.events.map((ev) => (
                    <li key={ev.name} className={styles['features__event-row']}>
                      <span className={styles['features__event-time']}>{ev.time}</span>
                      <span className={styles['features__event-name']}>{ev.name}</span>
                      <span className={styles['features__event-note']}>{ev.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <FlaskConical size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Test Mode</h3>
              <p className={styles['features__card-desc']}>
                Simulate delivered, bounced, and complaint states safely without risking real
                domain reputation.
              </p>
            </div>
          </article>

          <article
            className={`${styles.features__card} ${styles['features__card--wide']}`}
            onMouseMove={handleSpotlightMove}
          >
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
                      onClick={() => {
                        setWebhookId(ev.id);
                        setCopiedWebhook(false);
                      }}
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
                  <div className={styles['features__console-actions']}>
                    <button
                      type="button"
                      className={styles['features__copy-btn']}
                      onClick={handleCopyWebhook}
                      aria-label="Copy webhook JSON"
                    >
                      {copiedWebhook ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedWebhook ? 'Copied' : 'Copy'}</span>
                    </button>
                    <span className={`${styles.features__status} ${styles['features__status--emerald']}`}>
                      200 OK
                    </span>
                  </div>
                </div>

                <pre className={styles.features__json}>
                  <code>
                    {activeWebhook.lines.map((line, lIdx) => (
                      <span key={`${activeWebhook.id}-${lIdx}`} className={styles['features__json-line']}>
                        {line.map((tok, tIdx) => (
                          <span key={`${lIdx}-${tIdx}`} className={styles[`features__tok--${tok.t}`]}>
                            {tok.v}
                          </span>
                        ))}
                      </span>
                    ))}
                  </code>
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

          <article
            className={`${styles.features__card} ${styles['features__card--compact']}`}
            onMouseMove={handleSpotlightMove}
          >
            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <ShieldCheck size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Reach humans, not spam</h3>
              <p className={styles['features__card-desc']}>
                Automated DNS verification, BIMI brand logos, and proactive blocklist monitoring.
              </p>
              <ul className={styles['features__dns-list']}>
                {DNS_RECORDS.map((item) => (
                  <li key={item.record} className={styles['features__dns-row']}>
                    <span>{item.record}</span>
                    <strong className={styles['features__dns-ok']}>
                      <CheckCircle2 size={12} />
                      {item.state}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article
            className={`${styles.features__card} ${styles['features__card--compact']}`}
            onMouseMove={handleSpotlightMove}
          >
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
                  <li key={region.code} className={styles['features__region-item']}>
                    <div className={styles['features__region-top']}>
                      <span className={styles['features__region-name']}>
                        <i className={styles['features__region-dot']} aria-hidden="true" />
                        {region.code}
                      </span>
                      <strong>{region.latency}</strong>
                    </div>
                    <div className={styles['features__region-track']} aria-hidden="true">
                      <span
                        className={styles['features__region-fill']}
                        style={{ width: region.width }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article
            className={`${styles.features__card} ${styles['features__card--compact']}`}
            onMouseMove={handleSpotlightMove}
          >
            <div className={styles['features__card-body']}>
              <div className={styles.features__icon}>
                <BarChart3 size={18} />
              </div>
              <h3 className={styles['features__card-title']}>Broadcasts &amp; Analytics</h3>
              <p className={styles['features__card-desc']}>
                Segment contacts effortlessly and track inbox placement with live charts.
              </p>
              <div className={styles.features__sparkline}>
                <div className={styles['features__sparkline-kpis']}>
                  <span>99.8% Inbox</span>
                  <span>48.2% Open</span>
                  <span>0.04% Bounce</span>
                </div>
                <svg viewBox="0 0 220 62" className={styles['features__sparkline-svg']} aria-hidden="true">
                  <defs>
                    <linearGradient id="bentoSpark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="16" x2="220" y2="16" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="38" x2="220" y2="38" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <path
                    d="M 6 48 L 40 39 L 76 42 L 112 27 L 148 30 L 184 16 L 214 10 L 214 58 L 6 58 Z"
                    fill="url(#bentoSpark)"
                  />
                  <path
                    d="M 6 48 L 40 39 L 76 42 L 112 27 L 148 30 L 184 16 L 214 10"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="112" cy="27" r="3" fill="#0b0b0e" stroke="#38bdf8" strokeWidth="1.8" />
                  <circle cx="214" cy="10" r="3.5" fill="#38bdf8" />
                </svg>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
