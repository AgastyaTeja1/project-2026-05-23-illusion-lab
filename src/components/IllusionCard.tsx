'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { IllusionCanvas } from './IllusionCanvas';
import type { IllusionDef } from '@/types/illusion';
import { cn, clamp } from '@/lib/utils';
import { CATEGORY_LABELS } from '@/lib/illusions';
import { useState, useRef } from 'react';

const CATEGORY_COLORS: Record<string, string> = {
  geometric: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'color-contrast': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  motion: 'bg-green-500/20 text-green-400 border-green-500/30',
  cognitive: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'figure-ground': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

type Props = {
  illusion: IllusionDef;
  isDark: boolean;
  index: number;
};

function getDefaultParams(illusion: IllusionDef): Record<string, number> {
  return Object.fromEntries(illusion.parameters.map((p) => [p.name, p.defaultValue]));
}

export function IllusionCard({ illusion, isDark, index }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: clamp(y * -12, -8, 8), y: clamp(x * 12, -8, 8) });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link href={`/illusions/${illusion.slug}`} tabIndex={0} aria-label={`Explore ${illusion.name}`}>
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.4s ease' : 'transform 0.1s ease',
          }}
          className={cn(
            'group rounded-2xl border overflow-hidden cursor-pointer',
            'transition-shadow duration-300 hover:shadow-xl',
            isDark
              ? 'bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/8'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-slate-200/50'
          )}
        >
          {/* Canvas preview */}
          <div
            className={cn(
              'relative overflow-hidden',
              isDark ? 'bg-slate-900' : 'bg-slate-50'
            )}
          >
            <IllusionCanvas
              illusion={illusion}
              params={getDefaultParams(illusion)}
              reveal={false}
              isDark={isDark}
              width={360}
              height={220}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className={cn(
                'text-xs px-3 py-1 rounded-full font-medium',
                'bg-orange-500 text-white shadow-lg'
              )}>
                Explore →
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className={cn(
                'font-semibold text-base leading-tight group-hover:text-orange-500 transition-colors',
                isDark ? 'text-slate-100' : 'text-slate-800'
              )}>
                {illusion.name}
              </h3>
              <span className={cn(
                'flex-shrink-0 text-xs px-2 py-0.5 rounded-full border font-medium',
                CATEGORY_COLORS[illusion.category]
              )}>
                {CATEGORY_LABELS[illusion.category]}
              </span>
            </div>

            <p className={cn(
              'text-sm leading-relaxed line-clamp-2',
              isDark ? 'text-slate-400' : 'text-slate-500'
            )}>
              {illusion.tagline}
            </p>

            <div className={cn(
              'flex items-center gap-3 text-xs pt-1',
              isDark ? 'text-slate-500' : 'text-slate-400'
            )}>
              <span>{illusion.discoveredBy.split(' ').slice(-1)[0]}</span>
              <span>·</span>
              <span>{illusion.year}</span>
              {illusion.animated && (
                <>
                  <span>·</span>
                  <span className="text-green-500">Animated</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
