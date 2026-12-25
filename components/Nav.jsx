'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const links = [
  { href: '/about', label: 'about' },
  { href: '/projects', label: 'projects' },
  { href: '/skills', label: 'skills' },
  { href: '/blog', label: 'newsletter' },
  { href: '/travel', label: 'travel' },
];

export default function Nav({ name }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.08] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] w-full max-w-content items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="text-[17px] font-medium tracking-[-0.02em]">{name}</span>
          <span className="h-1 w-1 rounded-full bg-accent opacity-0 transition group-hover:opacity-100" />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-8">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[12px] tracking-[-0.01em] transition-colors sm:text-[15px] ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 h-px w-full bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
