'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/Navigation';
import { IllusionCard } from '@/components/IllusionCard';
import { ILLUSIONS, CATEGORY_LABELS } from '@/lib/illusions';
import { cn } from '@/lib/utils';
import type { IllusionCategory } from '@/types/illusion';

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as IllusionCategory[];

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);
  const [activeCategory, setActiveCategory] = useState<IllusionCategory | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return ILLUSIONS.filter((il) => {
      const matchCat = activeCategory === 'all' || il.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        il.name.toLowerCase().includes(q) ||
        il.tagline.toLowerCase().includes(q) ||
        il.discoveredBy.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div
      className={cn(
        'min-h-screen transition-colors duration-300',
        isDark ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      )}
    >
      <Navigation isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            <span className="gradient-text">Illusion Lab</span>
          </h1>
          <p className={cn('text-lg max-w-xl mx-auto', isDark ? 'text-slate-400' : 'text-slate-600')}>
            11 classic optical illusions — adjust parameters, reveal the truth, and discover why your brain sees what isn&apos;t there.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm">
            {[
              { icon: '👁', label: '11 Illusions' },
              { icon: '🎛', label: 'Live Controls' },
              { icon: '🧪', label: 'Science Explained' },
              { icon: '🧠', label: 'Perception Quiz' },
            ].map((f) => (
              <div key={f.label} className={cn('flex items-center gap-1.5', isDark ? 'text-slate-400' : 'text-slate-500')}>
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <input
            type="text"
            placeholder="Search illusions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              'flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none transition-all',
              isDark
                ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500/50 focus:bg-white/8'
                : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20'
            )}
            aria-label="Search illusions"
          />

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                'px-3 py-2 rounded-xl text-sm font-medium transition-all active:scale-95',
                activeCategory === 'all'
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/25'
                  : isDark
                  ? 'bg-white/5 text-slate-400 hover:bg-white/10'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              )}
            >
              All
            </button>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-3 py-2 rounded-xl text-sm font-medium transition-all active:scale-95',
                  activeCategory === cat
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/25'
                    : isDark
                    ? 'bg-white/5 text-slate-400 hover:bg-white/10'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                )}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className={cn('text-center py-20', isDark ? 'text-slate-500' : 'text-slate-400')}>
            <div className="text-4xl mb-3">🔍</div>
            <p>No illusions found for &ldquo;{search}&rdquo;</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((illusion, idx) => (
              <IllusionCard key={illusion.slug} illusion={illusion} isDark={isDark} index={idx} />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className={cn('mt-16 text-center text-sm', isDark ? 'text-slate-600' : 'text-slate-400')}>
          <p>Built with Next.js · Canvas API · Framer Motion</p>
          <p className="mt-1">All illusions rendered in-browser — no images, pure math.</p>
        </div>
      </main>
    </div>
  );
}
