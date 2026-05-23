import type { IllusionDef } from '@/types/illusion';

export const hermannGrid: IllusionDef = {
  slug: 'hermann-grid',
  name: 'Hermann Grid',
  category: 'color-contrast',
  tagline: 'Ghost dots appear where none exist',
  description:
    'A grid of dark squares on a white background shows ghostly gray dots at the intersections — but when you look directly at an intersection, the dot vanishes. There are no dots actually drawn.',
  scienceExplanation:
    'The effect arises from lateral inhibition in the retina. Retinal ganglion cells have center-surround receptive fields: a cell excited by the white corridor center is inhibited by the white from all four surrounding corridors at an intersection, but only two corridors at a non-intersection point. This extra inhibition at intersections reduces the signal, making them appear darker (gray). Looking directly at an intersection puts it in the fovea where receptive fields are tiny, eliminating the spurious inhibition.',
  discoveredBy: 'Ludimar Hermann',
  year: 1870,
  animated: false,
  parameters: [
    { name: 'cellSize', label: 'Square Size', min: 30, max: 80, step: 5, defaultValue: 50 },
    { name: 'gapSize', label: 'Gap Width', min: 6, max: 20, step: 2, defaultValue: 12 },
  ],
  quizQuestion: 'Do you see gray dots appearing at the white intersections?',
  quizOptions: ['Yes — I see gray dots flickering at the intersections', 'No — all intersections are pure white'],
  quizCorrectIndex: 0,
  quizExplanation:
    'The gray dots are an illusion caused by lateral inhibition in the retina! Try looking directly at an intersection — the dot disappears.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { cellSize, gapSize } = params;
    const squareColor = isDark ? '#f1f5f9' : '#1e293b';
    const bgColor = isDark ? '#1e293b' : '#f8fafc';
    const revealColor = '#22c55e';

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    const step = cellSize + gapSize;
    const cols = Math.ceil(width / step) + 1;
    const rows = Math.ceil(height / step) + 1;
    const startX = -((cols * step - width) / 2) + gapSize / 2;
    const startY = -((rows * step - height) / 2) + gapSize / 2;

    ctx.fillStyle = squareColor;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * step;
        const y = startY + r * step;
        ctx.fillRect(x, y, cellSize, cellSize);
      }
    }

    if (reveal) {
      // Highlight one intersection
      const mx = startX + Math.floor(cols / 2) * step + cellSize;
      const my = startY + Math.floor(rows / 2) * step + cellSize;
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mx, my, gapSize, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.shadowColor = bgColor;
      ctx.shadowBlur = 4;
      ctx.fillText('← Pure white — no dot drawn →', width / 2, height - 10);
      ctx.shadowBlur = 0;
    }
  },
};
