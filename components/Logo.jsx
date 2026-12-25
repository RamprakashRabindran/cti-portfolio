import { logos } from '@/lib/logos';

export function hasLogo(slug) {
  return Boolean(slug && logos[slug]);
}

export default function Logo({ slug, className = 'h-6 w-6' }) {
  const mark = logos[slug];
  if (!mark) return null;

  return (
    <svg
      role="img"
      aria-label={mark.title}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      {mark.paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

export function Wordmark({ label, abbr, className = '' }) {
  const derived = (label || '')
    .replace(/[^A-Za-z0-9&+ ]/g, '')
    .split(' ')
    .filter(Boolean)
    .map((word) => (word.length <= 4 ? word.toUpperCase() : word.slice(0, 4).toUpperCase()))
    .join(' ');

  const text = (abbr && abbr.trim()) || derived;

  return (
    <span
      className={`font-mono text-[9.5px] font-medium uppercase leading-none tracking-[0.08em] ${className}`}
    >
      {text}
    </span>
  );
}
