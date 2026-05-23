'use client';

import type { ParameterDef } from '@/types/illusion';
import { cn } from '@/lib/utils';

type Props = {
  parameters: ParameterDef[];
  values: Record<string, number>;
  onChange: (name: string, value: number) => void;
  onReset: () => void;
  isDark: boolean;
};

export function ParameterControls({ parameters, values, onChange, onReset, isDark }: Props) {
  if (parameters.length === 0) return null;

  return (
    <div
      className={cn(
        'rounded-xl border p-4 space-y-4',
        isDark
          ? 'bg-white/5 border-white/10 backdrop-blur-md'
          : 'bg-black/5 border-black/10 backdrop-blur-md'
      )}
    >
      <div className="flex items-center justify-between">
        <h3
          className={cn(
            'text-sm font-semibold uppercase tracking-wider',
            isDark ? 'text-slate-400' : 'text-slate-500'
          )}
        >
          Parameters
        </h3>
        <button
          onClick={onReset}
          className={cn(
            'text-xs px-2 py-1 rounded-md transition-all active:scale-95',
            isDark
              ? 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
              : 'text-slate-500 hover:text-slate-700 hover:bg-black/10'
          )}
          aria-label="Reset parameters to default"
        >
          Reset
        </button>
      </div>

      {parameters.map((param) => (
        <div key={param.name} className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label
              htmlFor={`param-${param.name}`}
              className={cn('text-sm font-medium', isDark ? 'text-slate-300' : 'text-slate-600')}
            >
              {param.label}
            </label>
            <span
              className={cn(
                'text-xs font-mono px-2 py-0.5 rounded',
                isDark ? 'bg-white/10 text-slate-300' : 'bg-black/10 text-slate-600'
              )}
            >
              {values[param.name]}{param.unit ?? ''}
            </span>
          </div>
          <input
            id={`param-${param.name}`}
            type="range"
            min={param.min}
            max={param.max}
            step={param.step}
            value={values[param.name]}
            onChange={(e) => onChange(param.name, parseFloat(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-orange-500"
            aria-label={`${param.label}: ${values[param.name]}${param.unit ?? ''}`}
          />
          <div className={cn('flex justify-between text-xs', isDark ? 'text-slate-500' : 'text-slate-400')}>
            <span>{param.min}{param.unit ?? ''}</span>
            <span>{param.max}{param.unit ?? ''}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
