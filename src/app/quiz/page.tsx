'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { QuizGame } from '@/components/QuizGame';
import { cn } from '@/lib/utils';

export default function QuizPage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={cn(
        'min-h-screen transition-colors duration-300',
        isDark ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      )}
    >
      <Navigation isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />

      <main className="max-w-2xl mx-auto px-4 py-10">
        <QuizGame isDark={isDark} />
      </main>
    </div>
  );
}
