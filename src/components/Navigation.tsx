'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Props = {
  isDark: boolean;
  onToggleDark: () => void;
};

export function Navigation({ isDark, onToggleDark }: Props) {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Gallery' },
    { href: '/quiz', label: 'Quiz' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-md',
        isDark
          ? 'bg-slate-900/80 border-white/10'
          : 'bg-white/80 border-slate-200'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl">👁</span>
          <span className={cn(
            'font-bold text-lg tracking-tight group-hover:text-orange-500 transition-colors',
            isDark ? 'text-white' : 'text-slate-900'
          )}>
            Illusion Lab
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                  active
                    ? 'bg-orange-500 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-400 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            className={cn(
              'ml-2 p-2 rounded-lg transition-all active:scale-90',
              isDark
                ? 'text-slate-400 hover:text-yellow-400 hover:bg-white/10'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            )}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
