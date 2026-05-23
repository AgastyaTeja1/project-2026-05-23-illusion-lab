import { describe, it, expect, vi } from 'vitest';
import { ILLUSIONS, getIllusion, CATEGORY_LABELS } from '../src/lib/illusions';

describe('Illusion registry', () => {
  it('should export at least 10 illusions', () => {
    expect(ILLUSIONS.length).toBeGreaterThanOrEqual(10);
  });

  it('should have unique slugs', () => {
    const slugs = ILLUSIONS.map((i) => i.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });

  it('should have required fields on every illusion', () => {
    for (const il of ILLUSIONS) {
      expect(il.slug).toBeTruthy();
      expect(il.name).toBeTruthy();
      expect(il.category).toBeTruthy();
      expect(il.description).toBeTruthy();
      expect(il.scienceExplanation).toBeTruthy();
      expect(il.discoveredBy).toBeTruthy();
      expect(il.year).toBeGreaterThan(1800);
      expect(typeof il.render).toBe('function');
      expect(Array.isArray(il.parameters)).toBe(true);
      expect(il.quizQuestion).toBeTruthy();
      expect(Array.isArray(il.quizOptions)).toBe(true);
      expect(il.quizOptions.length).toBeGreaterThanOrEqual(2);
      expect(il.quizCorrectIndex).toBeGreaterThanOrEqual(0);
      expect(il.quizCorrectIndex).toBeLessThan(il.quizOptions.length);
    }
  });

  it('should find illusions by slug', () => {
    const il = getIllusion('muller-lyer');
    expect(il).toBeDefined();
    expect(il?.name).toContain('Müller-Lyer');
  });

  it('should return undefined for unknown slug', () => {
    expect(getIllusion('nonexistent-illusion')).toBeUndefined();
  });

  it('should have valid parameter definitions', () => {
    for (const il of ILLUSIONS) {
      for (const p of il.parameters) {
        expect(p.name).toBeTruthy();
        expect(p.label).toBeTruthy();
        expect(p.min).toBeLessThan(p.max);
        expect(p.defaultValue).toBeGreaterThanOrEqual(p.min);
        expect(p.defaultValue).toBeLessThanOrEqual(p.max);
        expect(p.step).toBeGreaterThan(0);
      }
    }
  });

  it('should render without throwing for all illusions', () => {
    const mockCtx = {
      clearRect: vi.fn(), fillRect: vi.fn(), strokeRect: vi.fn(),
      fillText: vi.fn(), beginPath: vi.fn(), moveTo: vi.fn(),
      lineTo: vi.fn(), arc: vi.fn(), closePath: vi.fn(),
      fill: vi.fn(), stroke: vi.fn(), setLineDash: vi.fn(),
      createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
      fillStyle: '', strokeStyle: '', lineWidth: 1,
      lineCap: 'butt', lineJoin: 'miter', globalAlpha: 1,
      font: '', textAlign: 'left', shadowColor: '', shadowBlur: 0,
    } as unknown as CanvasRenderingContext2D;

    for (const il of ILLUSIONS) {
      const params = Object.fromEntries(il.parameters.map((p) => [p.name, p.defaultValue]));
      expect(() =>
        il.render({ ctx: mockCtx, params, reveal: false, width: 480, height: 320, isDark: true })
      ).not.toThrow();
      expect(() =>
        il.render({ ctx: mockCtx, params, reveal: true, width: 480, height: 320, isDark: false })
      ).not.toThrow();
    }
  });

  it('should have all categories defined in CATEGORY_LABELS', () => {
    const knownCategories = Object.keys(CATEGORY_LABELS);
    for (const il of ILLUSIONS) {
      expect(knownCategories).toContain(il.category);
    }
  });
});
