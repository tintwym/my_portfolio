'use client';

import { useState } from 'react';
import { contact, site } from '@/data/content';
import Reveal from './Reveal';

// Accept either the bare id or the full https://formspree.io/f/<id> endpoint.
const RAW_FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim()
  .replace(/\/+$/, '')
  .split('/')
  .pop();
const FORMSPREE_ID =
  RAW_FORMSPREE_ID && RAW_FORMSPREE_ID !== 'your-formspree-id' ? RAW_FORMSPREE_ID : '';

function LinkIcon({ type }: { type: (typeof contact.links)[number]['type'] }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (type) {
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'email':
      return (
        <svg {...common}>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
        </svg>
      );
    default:
      return null;
  }
}

function openMailto({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const to = site.email;
  const mailSubject = encodeURIComponent(subject || `Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${to}?subject=${mailSubject}&body=${body}`;
}

export default function Contact() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('');
    setError(false);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      subject: String(data.get('subject') || '').trim(),
      message: String(data.get('message') || '').trim(),
    };

    if (FORMSPREE_ID) {
      setSending(true);
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!res.ok) throw new Error('Formspree error');
        setStatus('Thanks — your message was sent. I will reply within one to two business days.');
        form.reset();
      } catch {
        setError(true);
        setStatus(`Could not send via the form. Opening your email app instead. If it does not open, email ${site.email}.`);
        openMailto(payload);
      } finally {
        setSending(false);
      }
      return;
    }

    openMailto(payload);
    setStatus(`Opening your email app with this message. If it does not open, email ${site.email}.`);
  };

  return (
    <section
      id="contact"
      className="section section-contact"
      aria-labelledby="contact-heading"
    >
      <div className="section-inner">
        <Reveal className="contact-layout">
          <div className="contact-info">
            <p className="section-kicker">{contact.kicker}</p>
            <h2 id="contact-heading" className="section-title">
              {contact.title}
            </h2>
            <p className="contact-subtext">{contact.subtext}</p>
            <div className="contact-links">
              {contact.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="contact-link"
                  {...(link.href.startsWith('http')
                    ? { rel: 'noopener noreferrer', target: '_blank' }
                    : {})}
                >
                  <span className="contact-link-icon">
                    <LinkIcon type={link.type} />
                  </span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="contact-form-panel">
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              aria-label="Contact form"
            >
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Role or project enquiry"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about the opportunity…"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary contact-submit"
                disabled={sending}
              >
                {sending ? 'Sending…' : 'Send message'}
              </button>
              {status ? (
                <p className={`form-status${error ? ' is-error' : ''}`} role="status">
                  {status}
                </p>
              ) : null}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
