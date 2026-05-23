import type { IllusionDef } from '@/types/illusion';

export const whitesIllusion: IllusionDef = {
  slug: 'whites-illusion',
  name: "White's Illusion",
  category: 'color-contrast',
  tagline: 'Same gray looks brighter or darker',
  description:
    'Gray rectangles sit on a black-and-white striped background. The gray bars on white stripes look noticeably darker than the gray bars on black stripes — yet all gray bars are the exact same color.',
  scienceExplanation:
    "Unlike simple simultaneous contrast (which lateral inhibition explains well), White's illusion is reversed — the gray touching more white looks DARKER, not lighter. This suggests a higher-level explanation: the visual system uses T-junctions to assign the gray bars to perceptual groups. Bars flanked by white are grouped with the black stripes (their background), while bars flanked by black are grouped with the white stripes. Each group adopts the luminance of its assigned background, driving the perceived brightness apart.",
  discoveredBy: 'Michael White',
  year: 1979,
  animated: false,
  parameters: [
    { name: 'stripeWidth', label: 'Stripe Width', min: 20, max: 70, step: 5, defaultValue: 40 },
    { name: 'grayValue', label: 'Gray Level', min: 80, max: 180, step: 10, defaultValue: 128 },
    { name: 'barHeight', label: 'Bar Height', min: 0.2, max: 0.7, step: 0.05, defaultValue: 0.4 },
  ],
  quizQuestion: 'Which set of gray bars appears lighter?',
  quizOptions: [
    'The bars on the black stripes (left group)',
    'The bars on the white stripes (right group)',
    'Both groups are the same gray',
  ],
  quizCorrectIndex: 2,
  quizExplanation:
    "Both sets of gray bars are identical! Your visual system groups them with different background regions, making one look lighter and one darker.",
  render({ ctx, params, reveal, width, height, isDark }) {
    const { stripeWidth, grayValue, barHeight } = params;
    const numStripes = Math.ceil(width / stripeWidth) + 1;
    const g = Math.round(grayValue);
    const gray = `rgb(${g},${g},${g})`;
    const revealColor = '#f97316';

    // Draw horizontal stripes
    for (let i = 0; i < numStripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#000000' : '#ffffff';
      ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    }

    // Draw gray bars on alternating stripe sets
    const barH = height * barHeight;
    const barY = (height - barH) / 2;

    // Group A: gray bars overlapping black stripes (appear lighter)
    for (let i = 0; i < numStripes; i += 2) {
      ctx.fillStyle = gray;
      ctx.fillRect(i * stripeWidth, barY, stripeWidth, barH);
    }

    // Group B: gray bars overlapping white stripes (appear darker)
    for (let i = 1; i < numStripes; i += 2) {
      ctx.fillStyle = gray;
      ctx.fillRect(i * stripeWidth, barY + barH * 1.5, stripeWidth, barH);
    }

    // Labels
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(128,128,128,0.8)';
    ctx.shadowBlur = 3;
    ctx.fillText('Group A', width / 4, barY - 8);
    ctx.fillText('Group B', width / 4, barY + barH * 1.5 - 8);
    ctx.shadowBlur = 0;

    if (reveal) {
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      // Draw boxes around all gray bars to show they're same color
      for (let i = 0; i < numStripes; i++) {
        const bY = i % 2 === 0 ? barY : barY + barH * 1.5;
        ctx.strokeRect(i * stripeWidth + 1, bY + 1, stripeWidth - 2, barH - 2);
      }
      ctx.setLineDash([]);

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`All bars: rgb(${g},${g},${g}) — identical!`, width / 2, height - 8);
    }
  },
};
