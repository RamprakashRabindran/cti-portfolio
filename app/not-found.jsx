import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-start justify-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-5 text-[clamp(1.8rem,4vw,2.8rem)] font-medium tracking-[-0.04em]">Nothing at this address.</h1>
      <Link href="/" className="mt-8 border-b border-ink pb-0.5 text-[14px] text-muted transition-colors hover:border-accent hover:text-accent">
        Back to the start
      </Link>
    </div>
  );
}
