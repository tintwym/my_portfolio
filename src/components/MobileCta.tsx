'use client';

import ResumeDownload from '@/components/ResumeDownload';
import { scrollToHash } from '@/utils/scroll';

export default function MobileCta() {
  return (
    <div className="mobile-cta" aria-label="Quick actions">
      <ResumeDownload variant="mobile-secondary" label="Download CV" />
      <a
        href="#contact"
        className="mobile-cta-btn mobile-cta-btn--primary"
        onClick={(e) => {
          e.preventDefault();
          scrollToHash('#contact');
        }}
      >
        Contact me
      </a>
    </div>
  );
}
