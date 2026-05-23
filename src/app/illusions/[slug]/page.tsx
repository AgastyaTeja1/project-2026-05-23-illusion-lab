'use client';

import { useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/Navigation';
import { IllusionCanvas } from '@/components/IllusionCanvas';
import { ParameterControls } from '@/components/ParameterControls';
import { getIllusion, ILLUSIONS, CATEGORY_LABELS } from '@/lib/illusions';
import { cn } from '@/lib/utils';

function getDefaultParams(illusion: ReturnType<typeof getIllusion>) {
  if (!illusion) return {};
  return Object.fromEntries(illusion.parameters.map((p) => [p.name, p.defaultValue]));
}

export default function IllusionPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [isDark, setIsDark] = useState(true);
  const illusion = getIllusion(params.slug);
  const [illusionParams, setIllusionParams] = useState<Record<string, number>>(
    () => getDefaultParams(illusion)
  );
  const [reveal, setReveal] = useState(false);
  const [expandedSection, setExpandedSection] = useState<'science' | null>('science');

  const handleParamChange = useCallback((name: string, value: number) => {
    setIllusionParams((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setIllusionParams(getDefaultParams(illusion));
  }, [illusion]);

  if (!illusion) {
    return (
      <div className={cn('min-h-screen flex flex-col items-center justify-center', isDark ? 'bg-slate-950' : 'bg-slate-50')}>
        <div className="text-4xl mb-4">🔍</div>
        <h2 className={cn('text-xl font-semibold mb-4', isDark ? 'text-white' : 'text-slate-900')}>
          Illusion not found
        </h2>
        <Link href="/" className="text-orange-500 hover:underline">← Back to Gallery</Link>
      </div>
    );
  }

  // Find adjacent illusions for prev/next navigation
  const currentIdx = ILLUSIONS.findIndex((i) => i.slug === illusion.slug);
  const prevIllusion = currentIdx > 0 ? ILLUSIONS[currentIdx - 1] : null;
  const nextIllusion = currentIdx < ILLUSIONS.length - 1 ? ILLUSIONS[currentIdx + 1] : null;

  return (
    <div
      className={cn(
        'min-h-screen transition-colors duration-300',
        isDark ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      )}
    >
      <Navigation isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
          <Link href="/" className={cn('hover:text-orange-500 transition-colors', isDark ? 'text-slate-400' : 'text-slate-500')}>
            Gallery
          </Link>
          <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>/</span>
          <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{illusion.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
          {/* Left — Canvas + controls */}
          <div className="space-y-5">
            {/* Title */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full border font-medium',
                    isDark ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                  )}>
                    {CATEGORY_LABELS[illusion.category]}
                  </span>
                  <h1 className={cn('text-2xl md:text-3xl font-black mt-2', isDark ? 'text-white' : 'text-slate-900')}>
                    {illusion.name}
                  </h1>
                  <p className={cn('text-sm mt-1', isDark ? 'text-slate-400' : 'text-slate-500')}>
                    {illusion.discoveredBy} · {illusion.year}
                  </p>
                </div>

                {/* Reveal toggle */}
                <button
                  onClick={() => setReveal((r) => !r)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all active:scale-95',
                    reveal
                      ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                      : isDark
                      ? 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  )}
                  aria-label={reveal ? 'Hide the truth' : 'Reveal the truth'}
                >
                  {reveal ? '🙈 Hide' : '🔍 Reveal'}
                </button>
              </div>
            </motion.div>

            {/* Main canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                'rounded-2xl overflow-hidden border relative',
                isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'
              )}
            >
              <IllusionCanvas
                illusion={illusion}
                params={illusionParams}
                reveal={reveal}
                isDark={isDark}
                width={720}
                height={420}
                className="w-full h-auto"
              />
              <AnimatePresence>
                {reveal && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-3 left-3 px-3 py-1.5 bg-green-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-lg"
                  >
                    ✓ Truth revealed
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Parameter controls */}
            <ParameterControls
              parameters={illusion.parameters}
              values={illusionParams}
              onChange={handleParamChange}
              onReset={handleReset}
              isDark={isDark}
            />

            {/* Prev / Next navigation */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => prevIllusion && router.push(`/illusions/${prevIllusion.slug}`)}
                disabled={!prevIllusion}
                className={cn(
                  'flex-1 py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95',
                  !prevIllusion
                    ? 'opacity-30 cursor-not-allowed'
                    : isDark
                    ? 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
                )}
                aria-label={prevIllusion ? `Previous: ${prevIllusion.name}` : 'No previous illusion'}
              >
                ← {prevIllusion?.name ?? 'Previous'}
              </button>
              <button
                onClick={() => nextIllusion && router.push(`/illusions/${nextIllusion.slug}`)}
                disabled={!nextIllusion}
                className={cn(
                  'flex-1 py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95',
                  !nextIllusion
                    ? 'opacity-30 cursor-not-allowed'
                    : isDark
                    ? 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
                )}
                aria-label={nextIllusion ? `Next: ${nextIllusion.name}` : 'No next illusion'}
              >
                {nextIllusion?.name ?? 'Next'} →
              </button>
            </div>
          </div>

          {/* Right — Info panel */}
          <div className="space-y-4">
            {/* Description */}
            <div className={cn(
              'rounded-xl border p-5',
              isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
            )}>
              <h2 className={cn('font-semibold mb-2', isDark ? 'text-slate-200' : 'text-slate-800')}>
                What you see
              </h2>
              <p className={cn('text-sm leading-relaxed', isDark ? 'text-slate-400' : 'text-slate-600')}>
                {illusion.description}
              </p>
            </div>

            {/* Science explanation accordion */}
            <div className={cn(
              'rounded-xl border overflow-hidden',
              isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
            )}>
              <button
                onClick={() => setExpandedSection((s) => s === 'science' ? null : 'science')}
                className={cn(
                  'w-full flex items-center justify-between p-5 text-left transition-colors',
                  isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'
                )}
                aria-expanded={expandedSection === 'science'}
              >
                <span className={cn('font-semibold text-sm', isDark ? 'text-slate-200' : 'text-slate-800')}>
                  🧪 The Science
                </span>
                <span className={cn('text-lg transition-transform', expandedSection === 'science' ? 'rotate-180' : '')}>
                  ⌄
                </span>
              </button>
              <AnimatePresence initial={false}>
                {expandedSection === 'science' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className={cn('px-5 pb-5 text-sm leading-relaxed', isDark ? 'text-slate-400' : 'text-slate-600')}>
                      {illusion.scienceExplanation}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quiz teaser */}
            <div className={cn(
              'rounded-xl border p-5 space-y-3',
              isDark ? 'bg-orange-500/10 border-orange-500/30' : 'bg-orange-50 border-orange-200'
            )}>
              <h3 className={cn('font-semibold text-sm', isDark ? 'text-orange-300' : 'text-orange-700')}>
                🧠 Quiz Question
              </h3>
              <p className={cn('text-sm', isDark ? 'text-slate-300' : 'text-slate-700')}>
                {illusion.quizQuestion}
              </p>
              <Link
                href="/quiz"
                className="block w-full text-center py-2 px-4 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg transition-all active:scale-95"
              >
                Take the Quiz →
              </Link>
            </div>

            {/* Meta */}
            <div className={cn(
              'rounded-xl border p-4 text-xs space-y-2',
              isDark ? 'bg-white/5 border-white/10 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-400'
            )}>
              <div className="flex justify-between">
                <span>Discovered by</span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{illusion.discoveredBy}</span>
              </div>
              <div className="flex justify-between">
                <span>Year</span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{illusion.year}</span>
              </div>
              <div className="flex justify-between">
                <span>Category</span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{CATEGORY_LABELS[illusion.category]}</span>
              </div>
              <div className="flex justify-between">
                <span>Animated</span>
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{illusion.animated ? 'Yes' : 'No'}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
