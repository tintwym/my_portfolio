'use client';

import { useEffect, useState } from 'react';
import { site } from '@/data/content';
import Icon from './Icon';

function copyWithFallback(text: string) {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const ok = document.execCommand('copy');
  field.remove();
  return ok;
}

export default function CopyEmail({ className = '' }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (state === 'idle') return undefined;
    const timer = window.setTimeout(() => setState('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState('copied');
    } catch {
      if (copyWithFallback(site.email)) {
        setState('copied');
        return;
      }
      setState('failed');
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button type="button" className={className} onClick={copy} title={site.email}>
      <Icon type={state === 'copied' ? 'check' : 'copy'} size={16} />
      <span aria-live="polite">
        {state === 'copied' ? 'Email copied' : state === 'failed' ? 'Opening email' : 'Copy email'}
      </span>
    </button>
  );
}
