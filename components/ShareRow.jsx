'use client';

import { useState } from 'react';

export default function ShareRow({ url, title, instagram }) {
  const [copied, setCopied] = useState(false);
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  async function shareToInstagram() {
    await copyLink();
    window.open(instagram || 'https://www.instagram.com/', '_blank', 'noreferrer');
  }

  const chip =
    'inline-flex items-center gap-2 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent';

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/[0.08] pt-6">
      <span className="label mr-1">share</span>
      <a href={linkedin} target="_blank" rel="noreferrer" className={chip} aria-label={`Share ${title} on LinkedIn`}>
        LinkedIn
        <span aria-hidden>↗</span>
      </a>
      <button type="button" onClick={shareToInstagram} className={chip} aria-label="Copy the link and open Instagram">
        Instagram
        <span aria-hidden>↗</span>
      </button>
      <button type="button" onClick={copyLink} className={chip} aria-live="polite">
        {copied ? <span className="text-live">Link copied</span> : 'Copy link'}
      </button>
    </div>
  );
}
