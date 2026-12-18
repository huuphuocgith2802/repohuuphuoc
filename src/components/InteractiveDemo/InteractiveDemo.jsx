import { useState } from 'react';
import {
  Terminal,
  Code2,
  Copy,
  Check,
  Play,
  Loader2,
  Monitor,
  Smartphone,
  Sun,
  Moon,
  Send,
  ShieldCheck,
} from 'lucide-react';
import styles from './InteractiveDemo.module.scss';

const SDK_SNIPPETS = [
  {
    id: 'node',
    label: 'Node.js',
    filename: 'send-email.ts',
    latency: '42ms',
    responseId: '49a3999c-0ce1-4ea6-ab68-afcd6dc2e794',
    raw: `import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'hello world',
  html: '<strong>it works!</strong>',
});`,
    lines: [
      [
        { type: 'keyword', text: 'import ' },
        { type: 'punctuation', text: '{ ' },
        { type: 'property', text: 'Resend' },
        { type: 'punctuation', text: ' } ' },
        { type: 'keyword', text: 'from ' },
        { type: 'string', text: "'resend'" },
        { type: 'punctuation', text: ';' },
      ],
      [],
      [
        { type: 'keyword', text: 'const ' },
        { type: 'property', text: 'resend ' },
        { type: 'punctuation', text: '= ' },
        { type: 'keyword', text: 'new ' },
        { type: 'function', text: 'Resend' },
        { type: 'punctuation', text: '(' },
        { type: 'string', text: "'re_xxxxxxxxx'" },
        { type: 'punctuation', text: ');' },
      ],
      [],
      [
        { type: 'keyword', text: 'await ' },
        { type: 'property', text: 'resend.emails.' },
        { type: 'function', text: 'send' },
        { type: 'punctuation', text: '({' },
      ],
      [
        { type: 'property', text: '  from' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: "'Acme <onboarding@resend.dev>'" },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  to' },
        { type: 'punctuation', text: ': [' },
        { type: 'string', text: "'delivered@resend.dev'" },
        { type: 'punctuation', text: '],' },
      ],
      [
        { type: 'property', text: '  subject' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: "'hello world'" },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  html' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: "'<strong>it works!</strong>'" },
        { type: 'punctuation', text: ',' },
      ],
      [{ type: 'punctuation', text: '});' }],
    ],
  },
  {
    id: 'python',
    label: 'Python',
    filename: 'send_email.py',
    latency: '45ms',
    responseId: 'e14b72d0-5a21-41f9-b044-92d8f30a6e51',
    raw: `import resend

resend.api_key = "re_xxxxxxxxx"

email = resend.Emails.send({
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<strong>it works!</strong>",
})`,
    lines: [
      [
        { type: 'keyword', text: 'import ' },
        { type: 'property', text: 'resend' },
      ],
      [],
      [
        { type: 'property', text: 'resend.api_key ' },
        { type: 'punctuation', text: '= ' },
        { type: 'string', text: '"re_xxxxxxxxx"' },
      ],
      [],
      [
        { type: 'property', text: 'email ' },
        { type: 'punctuation', text: '= ' },
        { type: 'property', text: 'resend.Emails.' },
        { type: 'function', text: 'send' },
        { type: 'punctuation', text: '({' },
      ],
      [
        { type: 'string', text: '  "from"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"Acme <onboarding@resend.dev>"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'string', text: '  "to"' },
        { type: 'punctuation', text: ': [' },
        { type: 'string', text: '"delivered@resend.dev"' },
        { type: 'punctuation', text: '],' },
      ],
      [
        { type: 'string', text: '  "subject"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"hello world"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'string', text: '  "html"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"<strong>it works!</strong>"' },
        { type: 'punctuation', text: ',' },
      ],
      [{ type: 'punctuation', text: '})' }],
    ],
  },
  {
    id: 'go',
    label: 'Go',
    filename: 'main.go',
    latency: '36ms',
    responseId: '32d810f2-4c77-46a2-8e33-0d1c9844e719',
    raw: `client := resend.NewClient("re_xxxxxxxxx")

params := &resend.SendEmailRequest{
  From:    "Acme <onboarding@resend.dev>",
  To:      []string{"delivered@resend.dev"},
  Subject: "hello world",
  Html:    "<strong>it works!</strong>",
}

sent, _ := client.Emails.Send(params)`,
    lines: [
      [
        { type: 'property', text: 'client ' },
        { type: 'punctuation', text: ':= ' },
        { type: 'property', text: 'resend.' },
        { type: 'function', text: 'NewClient' },
        { type: 'punctuation', text: '(' },
        { type: 'string', text: '"re_xxxxxxxxx"' },
        { type: 'punctuation', text: ')' },
      ],
      [],
      [
        { type: 'property', text: 'params ' },
        { type: 'punctuation', text: ':= &' },
        { type: 'property', text: 'resend.SendEmailRequest{' },
      ],
      [
        { type: 'property', text: '  From:    ' },
        { type: 'string', text: '"Acme <onboarding@resend.dev>"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  To:      ' },
        { type: 'punctuation', text: '[]string{' },
        { type: 'string', text: '"delivered@resend.dev"' },
        { type: 'punctuation', text: '},' },
      ],
      [
        { type: 'property', text: '  Subject: ' },
        { type: 'string', text: '"hello world"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  Html:    ' },
        { type: 'string', text: '"<strong>it works!</strong>"' },
        { type: 'punctuation', text: ',' },
      ],
      [{ type: 'punctuation', text: '}' }],
      [],
      [
        { type: 'property', text: 'sent, _ ' },
        { type: 'punctuation', text: ':= ' },
        { type: 'property', text: 'client.Emails.' },
        { type: 'function', text: 'Send' },
        { type: 'punctuation', text: '(params)' },
      ],
    ],
  },
  {
    id: 'ruby',
    label: 'Ruby',
    filename: 'mailer.rb',
    latency: '48ms',
    responseId: 'b7c09a1e-88f4-4c03-a95c-1f27d9b004a2',
    raw: `require "resend"

Resend.api_key = "re_xxxxxxxxx"

Resend::Emails.send({
  from: "Acme <onboarding@resend.dev>",
  to: ["delivered@resend.dev"],
  subject: "hello world",
  html: "<strong>it works!</strong>"
})`,
    lines: [
      [
        { type: 'keyword', text: 'require ' },
        { type: 'string', text: '"resend"' },
      ],
      [],
      [
        { type: 'property', text: 'Resend.api_key ' },
        { type: 'punctuation', text: '= ' },
        { type: 'string', text: '"re_xxxxxxxxx"' },
      ],
      [],
      [
        { type: 'property', text: 'Resend::Emails.' },
        { type: 'function', text: 'send' },
        { type: 'punctuation', text: '({' },
      ],
      [
        { type: 'property', text: '  from: ' },
        { type: 'string', text: '"Acme <onboarding@resend.dev>"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  to: ' },
        { type: 'punctuation', text: '[' },
        { type: 'string', text: '"delivered@resend.dev"' },
        { type: 'punctuation', text: '],' },
      ],
      [
        { type: 'property', text: '  subject: ' },
        { type: 'string', text: '"hello world"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '  html: ' },
        { type: 'string', text: '"<strong>it works!</strong>"' },
      ],
      [{ type: 'punctuation', text: '})' }],
    ],
  },
  {
    id: 'php',
    label: 'PHP',
    filename: 'send.php',
    latency: '51ms',
    responseId: '19f7c34a-91d4-4e82-98c0-4a1e72b90c11',
    raw: `$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<strong>it works!</strong>',
]);`,
    lines: [
      [
        { type: 'property', text: '$resend ' },
        { type: 'punctuation', text: '= ' },
        { type: 'property', text: 'Resend::' },
        { type: 'function', text: 'client' },
        { type: 'punctuation', text: '(' },
        { type: 'string', text: "'re_xxxxxxxxx'" },
        { type: 'punctuation', text: ');' },
      ],
      [],
      [
        { type: 'property', text: '$resend->emails->' },
        { type: 'function', text: 'send' },
        { type: 'punctuation', text: '([' },
      ],
      [
        { type: 'string', text: "  'from' " },
        { type: 'punctuation', text: '=> ' },
        { type: 'string', text: "'Acme <onboarding@resend.dev>'" },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'string', text: "  'to' " },
        { type: 'punctuation', text: '=> [' },
        { type: 'string', text: "'delivered@resend.dev'" },
        { type: 'punctuation', text: '],' },
      ],
      [
        { type: 'string', text: "  'subject' " },
        { type: 'punctuation', text: '=> ' },
        { type: 'string', text: "'hello world'" },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'string', text: "  'html' " },
        { type: 'punctuation', text: '=> ' },
        { type: 'string', text: "'<strong>it works!</strong>'" },
        { type: 'punctuation', text: ',' },
      ],
      [{ type: 'punctuation', text: ']);' }],
    ],
  },
  {
    id: 'rest',
    label: 'REST',
    filename: 'send-email.sh',
    latency: '39ms',
    responseId: 'c48102a7-63e1-49d0-b3d1-7f8a109c33f0',
    raw: `curl -X POST 'https://api.resend.com/emails' \\
  -H 'Authorization: Bearer re_xxxxxxxxx' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "from": "Acme <onboarding@resend.dev>",
    "to": ["delivered@resend.dev"],
    "subject": "hello world",
    "html": "<strong>it works!</strong>"
  }'`,
    lines: [
      [
        { type: 'function', text: 'curl ' },
        { type: 'keyword', text: '-X POST ' },
        { type: 'string', text: "'https://api.resend.com/emails'" },
        { type: 'punctuation', text: ' \\' },
      ],
      [
        { type: 'keyword', text: '  -H ' },
        { type: 'string', text: "'Authorization: Bearer re_xxxxxxxxx'" },
        { type: 'punctuation', text: ' \\' },
      ],
      [
        { type: 'keyword', text: '  -H ' },
        { type: 'string', text: "'Content-Type: application/json'" },
        { type: 'punctuation', text: ' \\' },
      ],
      [
        { type: 'keyword', text: '  -d ' },
        { type: 'string', text: "'{" },
      ],
      [
        { type: 'property', text: '    "from"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"Acme <onboarding@resend.dev>"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '    "to"' },
        { type: 'punctuation', text: ': [' },
        { type: 'string', text: '"delivered@resend.dev"' },
        { type: 'punctuation', text: '],' },
      ],
      [
        { type: 'property', text: '    "subject"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"hello world"' },
        { type: 'punctuation', text: ',' },
      ],
      [
        { type: 'property', text: '    "html"' },
        { type: 'punctuation', text: ': ' },
        { type: 'string', text: '"<strong>it works!</strong>"' },
      ],
      [{ type: 'string', text: "  }'" }],
    ],
  },
];

const EMAIL_TEMPLATES = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    filename: 'welcome.tsx',
    from: 'Acme <onboarding@acme.dev>',
    subject: 'Welcome to Acme, Alex',
    eyebrow: 'ACME PLATFORM',
    heading: 'Welcome to Acme, Alex',
    body: 'Your workspace is provisioned and your API keys are active. Start shipping transactional and broadcast emails in minutes.',
    cta: 'Open Dashboard',
    codeLines: [
      [
        { type: 'keyword', text: 'import ' },
        { type: 'punctuation', text: '{ ' },
        { type: 'property', text: 'Body, Button, Container, Heading, Html, Text' },
        { type: 'punctuation', text: ' }' },
      ],
      [
        { type: 'keyword', text: '  from ' },
        { type: 'string', text: "'@react-email/components'" },
        { type: 'punctuation', text: ';' },
      ],
      [],
      [
        { type: 'keyword', text: 'export function ' },
        { type: 'function', text: 'WelcomeEmail' },
        { type: 'punctuation', text: '({ ' },
        { type: 'property', text: 'name ' },
        { type: 'punctuation', text: '= ' },
        { type: 'string', text: "'Alex'" },
        { type: 'punctuation', text: ' }) {' },
      ],
      [{ type: 'keyword', text: '  return (' }],
      [{ type: 'tag', text: '    <Html>' }],
      [{ type: 'tag', text: '      <Body>' }],
      [{ type: 'tag', text: '        <Container>' }],
      [
        { type: 'tag', text: '          <Heading>' },
        { type: 'property', text: 'Welcome to Acme, {name}' },
        { type: 'tag', text: '</Heading>' },
      ],
      [
        { type: 'tag', text: '          <Text>' },
        { type: 'property', text: 'Your workspace is provisioned.' },
        { type: 'tag', text: '</Text>' },
      ],
      [
        { type: 'tag', text: '          <Button ' },
        { type: 'property', text: 'href' },
        { type: 'punctuation', text: '=' },
        { type: 'string', text: '"https://acme.dev/start"' },
        { type: 'tag', text: '>Open Dashboard</Button>' },
      ],
      [{ type: 'tag', text: '        </Container>' }],
      [{ type: 'tag', text: '      </Body>' }],
      [{ type: 'tag', text: '    </Html>' }],
      [{ type: 'punctuation', text: '  );' }],
      [{ type: 'punctuation', text: '}' }],
    ],
  },
  {
    id: 'magic-link',
    name: 'Magic Link',
    filename: 'magic-link.tsx',
    from: 'Raycast <auth@raycast.com>',
    subject: 'Your login code for Raycast',
    eyebrow: 'SECURITY VERIFICATION',
    heading: 'Sign in to Raycast',
    body: 'Use the one-time verification code below to complete your sign-in. This code expires in 10 minutes.',
    codeBox: '849 - 210',
    cta: 'Verify Sign-in',
    codeLines: [
      [
        { type: 'keyword', text: 'import ' },
        { type: 'punctuation', text: '{ ' },
        { type: 'property', text: 'Body, Button, CodeInline, Container, Html' },
        { type: 'punctuation', text: ' }' },
      ],
      [
        { type: 'keyword', text: '  from ' },
        { type: 'string', text: "'@react-email/components'" },
        { type: 'punctuation', text: ';' },
      ],
      [],
      [
        { type: 'keyword', text: 'export function ' },
        { type: 'function', text: 'MagicLinkEmail' },
        { type: 'punctuation', text: '({ ' },
        { type: 'property', text: 'code ' },
        { type: 'punctuation', text: '= ' },
        { type: 'string', text: "'849-210'" },
        { type: 'punctuation', text: ' }) {' },
      ],
      [{ type: 'keyword', text: '  return (' }],
      [{ type: 'tag', text: '    <Html>' }],
      [{ type: 'tag', text: '      <Body>' }],
      [{ type: 'tag', text: '        <Container>' }],
      [
        { type: 'tag', text: '          <CodeInline>' },
        { type: 'property', text: '{code}' },
        { type: 'tag', text: '</CodeInline>' },
      ],
      [
        { type: 'tag', text: '          <Button ' },
        { type: 'property', text: 'href' },
        { type: 'punctuation', text: '=' },
        { type: 'string', text: '"https://raycast.com/auth"' },
        { type: 'tag', text: '>Verify Sign-in</Button>' },
      ],
      [{ type: 'tag', text: '        </Container>' }],
      [{ type: 'tag', text: '      </Body>' }],
      [{ type: 'tag', text: '    </Html>' }],
      [{ type: 'punctuation', text: '  );' }],
      [{ type: 'punctuation', text: '}' }],
    ],
  },
  {
    id: 'receipt',
    name: 'Invoice Receipt',
    filename: 'receipt.tsx',
    from: 'Resend Billing <billing@resend.com>',
    subject: 'Your Resend Pro invoice (#INV-2026-089)',
    eyebrow: 'INVOICE #INV-2026-089',
    heading: 'Payment Received — $20.00',
    body: 'Thank you for subscribing to Resend Pro (50,000 emails/month). Your monthly quota has been renewed.',
    cta: 'Download PDF Receipt',
    codeLines: [
      [
        { type: 'keyword', text: 'import ' },
        { type: 'punctuation', text: '{ ' },
        { type: 'property', text: 'Body, Button, Container, Heading, Html' },
        { type: 'punctuation', text: ' }' },
      ],
      [
        { type: 'keyword', text: '  from ' },
        { type: 'string', text: "'@react-email/components'" },
        { type: 'punctuation', text: ';' },
      ],
      [],
      [
        { type: 'keyword', text: 'export function ' },
        { type: 'function', text: 'ReceiptEmail' },
        { type: 'punctuation', text: '({ ' },
        { type: 'property', text: 'total ' },
        { type: 'punctuation', text: '= ' },
        { type: 'string', text: "'$20.00'" },
        { type: 'punctuation', text: ' }) {' },
      ],
      [{ type: 'keyword', text: '  return (' }],
      [{ type: 'tag', text: '    <Html>' }],
      [{ type: 'tag', text: '      <Body>' }],
      [{ type: 'tag', text: '        <Container>' }],
      [
        { type: 'tag', text: '          <Heading>' },
        { type: 'property', text: 'Payment Received — {total}' },
        { type: 'tag', text: '</Heading>' },
      ],
      [
        { type: 'tag', text: '          <Button ' },
        { type: 'property', text: 'href' },
        { type: 'punctuation', text: '=' },
        { type: 'string', text: '"https://resend.com/billing"' },
        { type: 'tag', text: '>Download PDF</Button>' },
      ],
      [{ type: 'tag', text: '        </Container>' }],
      [{ type: 'tag', text: '      </Body>' }],
      [{ type: 'tag', text: '    </Html>' }],
      [{ type: 'punctuation', text: '  );' }],
      [{ type: 'punctuation', text: '}' }],
    ],
  },
];

export default function InteractiveDemo() {
  const [mode, setMode] = useState('sdk');
  const [activeLang, setActiveLang] = useState(SDK_SNIPPETS[0].id);
  const [copied, setCopied] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [runState, setRunState] = useState('idle');

  const [templateId, setTemplateId] = useState(EMAIL_TEMPLATES[0].id);
  const [previewWidth, setPreviewWidth] = useState('desktop');
  const [previewTheme, setPreviewTheme] = useState('light');
  const [mobilePane, setMobilePane] = useState('preview');
  const [previewSent, setPreviewSent] = useState(false);

  const snippet = SDK_SNIPPETS.find((item) => item.id === activeLang) || SDK_SNIPPETS[0];
  const template = EMAIL_TEMPLATES.find((item) => item.id === templateId) || EMAIL_TEMPLATES[0];

  const handleLangSelect = (id) => {
    setActiveLang(id);
    setCopied(false);
    setCopiedId(false);
    setRunState('idle');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.raw);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(snippet.responseId);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1600);
  };

  const handleRunTest = () => {
    if (runState === 'sending') return;
    setCopiedId(false);
    setRunState('sending');
    setTimeout(() => setRunState('done'), 320);
  };

  const handleSendPreview = () => {
    setPreviewSent(true);
    setTimeout(() => setPreviewSent(false), 1800);
  };

  return (
    <section id="demo" className={styles.demo}>
      <div className={styles.demo__container}>
        <div className={styles['demo__icon-tile']} aria-hidden="true">
          <Terminal size={22} />
        </div>

        <header className={styles.demo__header}>
          <span className={styles.demo__eyebrow}>Interactive Playground</span>
          <h2 className={styles.demo__title}>Integrate this morning</h2>
          <p className={styles.demo__subtitle}>
            Switch between official Resend SDKs to run a live simulated request, or preview
            responsive React Email templates side by side.
          </p>

          <div className={styles.demo__switcher} role="tablist" aria-label="Demo mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'sdk'}
              className={`${styles['demo__switch-btn']} ${
                mode === 'sdk' ? styles['demo__switch-btn--active'] : ''
              }`}
              onClick={() => setMode('sdk')}
            >
              <Terminal size={15} />
              <span>Email API SDKs</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'react-email'}
              className={`${styles['demo__switch-btn']} ${
                mode === 'react-email' ? styles['demo__switch-btn--active'] : ''
              }`}
              onClick={() => setMode('react-email')}
            >
              <Code2 size={15} />
              <span>React Email Preview</span>
            </button>
          </div>
        </header>

        {mode === 'sdk' ? (
          <div className={styles.demo__sdk}>
            <div className={styles.demo__langs} role="tablist" aria-label="SDK languages">
              {SDK_SNIPPETS.map((item) => {
                const isActive = item.id === snippet.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.demo__lang} ${
                      isActive ? styles['demo__lang--active'] : ''
                    }`}
                    onClick={() => handleLangSelect(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className={styles.demo__shell}>
              <div className={styles.demo__glow} aria-hidden="true" />
              <div className={styles.demo__window}>
                {runState === 'sending' && (
                  <div className={styles['demo__loading-bar']} aria-hidden="true" />
                )}
                <div className={styles.demo__bar}>
                  <div className={styles['demo__bar-left']}>
                    <span className={styles.demo__dots} aria-hidden="true">
                      <i className={styles.demo__dot} />
                      <i className={styles.demo__dot} />
                      <i className={styles.demo__dot} />
                    </span>
                    <span className={styles.demo__filename}>{snippet.filename}</span>
                  </div>

                  <div className={styles['demo__bar-actions']}>
                    <button
                      type="button"
                      className={styles['demo__action-btn']}
                      onClick={handleCopy}
                      aria-label="Copy code"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      className={styles['demo__action-btn--run']}
                      onClick={handleRunTest}
                    >
                      {runState === 'sending' ? (
                        <Loader2 size={14} className={styles.demo__spinner} />
                      ) : (
                        <Play size={14} />
                      )}
                      <span>{runState === 'sending' ? 'Sending...' : 'Run Test'}</span>
                    </button>
                  </div>
                </div>

                <div className={styles.demo__code}>
                  <pre className={styles.demo__pre}>
                    <code>
                      {snippet.lines.map((tokens, idx) => (
                        <span key={`${snippet.id}-${idx}`} className={styles.demo__line}>
                          <span className={styles['demo__line-num']}>{idx + 1}</span>
                          <span>
                            {tokens.length === 0
                              ? '\u00A0'
                              : tokens.map((token, tIdx) => (
                                  <span
                                    key={`${idx}-${tIdx}`}
                                    className={styles[`demo__token--${token.type}`]}
                                  >
                                    {token.text}
                                  </span>
                                ))}
                          </span>
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>

                {runState === 'done' && (
                  <div className={styles.demo__response} role="status">
                    <div className={styles['demo__response-top']}>
                      <div className={styles['demo__response-meta']}>
                        <span className={styles['demo__status-ok']}>200 OK</span>
                        <span className={styles.demo__latency}>{snippet.latency}</span>
                      </div>
                      <button
                        type="button"
                        className={styles['demo__action-btn']}
                        onClick={handleCopyId}
                      >
                        {copiedId ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedId ? 'Copied ID' : 'Copy ID'}</span>
                      </button>
                    </div>
                    <pre className={styles['demo__response-json']}>
                      <span className={styles['demo__token--punctuation']}>{'{\n  '}</span>
                      <span className={styles['demo__token--property']}>&quot;id&quot;</span>
                      <span className={styles['demo__token--punctuation']}>: </span>
                      <span className={styles['demo__token--string']}>
                        &quot;{snippet.responseId}&quot;
                      </span>
                      <span className={styles['demo__token--punctuation']}>{'\n}'}</span>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.demo__shell}>
            <div className={styles.demo__glow} aria-hidden="true" />
            <div className={styles.demo__window}>
              <div className={styles.demo__bar}>
                <div className={styles.demo__templates} role="tablist" aria-label="Email templates">
                  {EMAIL_TEMPLATES.map((tpl) => {
                    const isActive = tpl.id === template.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.demo__tpl} ${
                          isActive ? styles['demo__tpl--active'] : ''
                        }`}
                        onClick={() => setTemplateId(tpl.id)}
                      >
                        {tpl.name}
                      </button>
                    );
                  })}
                </div>

                <div className={styles.demo__controls}>
                  <div className={styles['demo__pane-switch']} role="group" aria-label="Mobile pane view">
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        mobilePane === 'code' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setMobilePane('code')}
                    >
                      Code
                    </button>
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        mobilePane === 'preview' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setMobilePane('preview')}
                    >
                      Preview
                    </button>
                  </div>

                  <div className={styles['demo__ctrl-group']} role="group" aria-label="Email viewport">
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        previewWidth === 'desktop' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setPreviewWidth('desktop')}
                      aria-label="Desktop email preview"
                    >
                      <Monitor size={14} />
                    </button>
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        previewWidth === 'mobile' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setPreviewWidth('mobile')}
                      aria-label="Mobile email preview"
                    >
                      <Smartphone size={14} />
                    </button>
                  </div>

                  <div className={styles['demo__ctrl-group']} role="group" aria-label="Email theme">
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        previewTheme === 'light' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setPreviewTheme('light')}
                      aria-label="Light email theme"
                    >
                      <Sun size={14} />
                    </button>
                    <button
                      type="button"
                      className={`${styles['demo__ctrl-btn']} ${
                        previewTheme === 'dark' ? styles['demo__ctrl-btn--active'] : ''
                      }`}
                      onClick={() => setPreviewTheme('dark')}
                      aria-label="Dark email theme"
                    >
                      <Moon size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className={styles['demo__action-btn--run']}
                    onClick={handleSendPreview}
                  >
                    {previewSent ? <Check size={13} /> : <Send size={13} />}
                    <span>{previewSent ? 'Preview Sent' : 'Send Preview'}</span>
                  </button>
                </div>
              </div>

              <div className={styles.demo__split}>
                <div
                  className={`${styles['demo__code-pane']} ${
                    mobilePane === 'code' ? styles['demo__pane--visible'] : ''
                  }`}
                >
                  <div className={styles['demo__pane-head']}>
                    <span>{template.filename}</span>
                    <span>React Email</span>
                  </div>
                  <pre className={styles.demo__pre}>
                    <code>
                      {template.codeLines.map((tokens, idx) => (
                        <span key={`${template.id}-${idx}`} className={styles.demo__line}>
                          <span className={styles['demo__line-num']}>{idx + 1}</span>
                          <span>
                            {tokens.length === 0
                              ? '\u00A0'
                              : tokens.map((token, tIdx) => (
                                  <span
                                    key={`${idx}-${tIdx}`}
                                    className={styles[`demo__token--${token.type}`]}
                                  >
                                    {token.text}
                                  </span>
                                ))}
                          </span>
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>

                <div
                  className={`${styles['demo__preview-pane']} ${
                    mobilePane === 'preview' ? styles['demo__pane--visible'] : ''
                  }`}
                >
                  <div className={styles['demo__email-meta']}>
                    <div className={styles['demo__email-meta-top']}>
                      <span>From: {template.from}</span>
                      <span className={styles['demo__dkim-badge']}>
                        <ShieldCheck size={12} />
                        DKIM Verified
                      </span>
                    </div>
                    <strong>Subject: {template.subject}</strong>
                  </div>

                  <div className={styles.demo__canvas}>
                    <div
                      className={`${styles['demo__email-card']} ${
                        previewWidth === 'mobile' ? styles['demo__email-card--mobile'] : ''
                      } ${previewTheme === 'dark' ? styles['demo__email-card--dark'] : ''}`}
                    >
                      <span
                        className={`${styles['demo__email-eyebrow']} ${
                          previewTheme === 'dark' ? styles['demo__email-eyebrow--dark'] : ''
                        }`}
                      >
                        {template.eyebrow}
                      </span>
                      <h3 className={styles['demo__email-heading']}>{template.heading}</h3>
                      <p className={styles['demo__email-body']}>{template.body}</p>
                      {template.codeBox && (
                        <div className={styles['demo__email-codebox']}>{template.codeBox}</div>
                      )}
                      <div
                        className={`${styles['demo__email-cta']} ${
                          previewTheme === 'dark' ? styles['demo__email-cta--dark'] : ''
                        }`}
                      >
                        {template.cta}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
