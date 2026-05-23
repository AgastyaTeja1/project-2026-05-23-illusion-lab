'use client';

import { useRef, useEffect, useCallback } from 'react';
import type { IllusionDef } from '@/types/illusion';

type Props = {
  illusion: IllusionDef;
  params: Record<string, number>;
  reveal: boolean;
  isDark: boolean;
  width?: number;
  height?: number;
  className?: string;
};

export function IllusionCanvas({
  illusion,
  params,
  reveal,
  isDark,
  width = 480,
  height = 320,
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const frameRef = useRef<number>(0);

  const draw = useCallback(
    (frame: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
      ctx.fillRect(0, 0, width, height);

      illusion.render({ ctx, params, reveal, width, height, isDark, frame });
    },
    [illusion, params, reveal, width, height, isDark]
  );

  useEffect(() => {
    if (!illusion.animated) {
      draw(0);
      return;
    }

    let running = true;
    const loop = () => {
      if (!running) return;
      frameRef.current += 1;
      draw(frameRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw, illusion.animated]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      style={{ imageRendering: 'pixelated' }}
      aria-label={`${illusion.name} optical illusion canvas`}
      role="img"
    />
  );
}
