'use client';

import { useState } from 'react';
import { contact, site } from '@/data/content';
import CopyEmail from './CopyEmail';
import Icon from './Icon';
import Reveal from './Reveal';

// Accept either the bare id or the full https://formspree.io/f/<id> endpoint.
const RAW_FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim()
  .replace(/\/+$/, '')
  .split('/')
  .pop();
const FORMSPREE_ID =
  RAW_FORMSPREE_ID && RAW_FORMSPREE_ID !== 'your-formspree-id' ? RAW_FORMSPREE_ID : '';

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
            <div className="contact-quick">
              <a className="btn btn-primary" href={`mailto:${site.email}`}>
                <Icon type="email" />
                Email me
              </a>
              <CopyEmail className="btn btn-secondary" />
            </div>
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
                    <Icon type={link.type} />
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
