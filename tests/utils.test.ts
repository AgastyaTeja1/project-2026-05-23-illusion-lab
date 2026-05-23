import { describe, it, expect } from 'vitest';
import { cn, clamp, lerp, formatTime, hexToRgb } from '../src/lib/utils';

describe('cn (class names utility)', () => {
  it('should merge class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('should handle conditional classes', () => {
    expect(cn('base', false && 'hidden', true && 'visible')).toBe('base visible');
  });

  it('should merge tailwind conflicting classes', () => {
    // tailwind-merge should pick the last one
    const result = cn('text-red-500', 'text-blue-500');
    expect(result).toBe('text-blue-500');
  });
});

describe('clamp', () => {
  it('should clamp below minimum', () => {
    expect(clamp(-5, 0, 100)).toBe(0);
  });

  it('should clamp above maximum', () => {
    expect(clamp(150, 0, 100)).toBe(100);
  });

  it('should pass through values within range', () => {
    expect(clamp(50, 0, 100)).toBe(50);
    expect(clamp(0, 0, 100)).toBe(0);
    expect(clamp(100, 0, 100)).toBe(100);
  });
});

describe('lerp', () => {
  it('should return start at t=0', () => {
    expect(lerp(10, 20, 0)).toBe(10);
  });

  it('should return end at t=1', () => {
    expect(lerp(10, 20, 1)).toBe(20);
  });

  it('should return midpoint at t=0.5', () => {
    expect(lerp(0, 100, 0.5)).toBe(50);
  });

  it('should handle negative ranges', () => {
    expect(lerp(-10, 10, 0.5)).toBe(0);
  });
});

describe('formatTime', () => {
  it('should format seconds under 60', () => {
    expect(formatTime(30)).toBe('30s');
    expect(formatTime(0)).toBe('0s');
  });

  it('should format minutes and seconds', () => {
    expect(formatTime(90)).toBe('1m 30s');
    expect(formatTime(60)).toBe('1m 0s');
    expect(formatTime(125)).toBe('2m 5s');
  });
});

describe('hexToRgb', () => {
  it('should parse hex colors', () => {
    expect(hexToRgb('#ff0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(hexToRgb('#0000ff')).toEqual({ r: 0, g: 0, b: 255 });
    expect(hexToRgb('#ffffff')).toEqual({ r: 255, g: 255, b: 255 });
    expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
  });

  it('should parse without # prefix', () => {
    expect(hexToRgb('ff8800')).toEqual({ r: 255, g: 136, b: 0 });
  });

  it('should return null for invalid input', () => {
    expect(hexToRgb('notacolor')).toBeNull();
    expect(hexToRgb('')).toBeNull();
  });
});
