import type { IllusionDef } from '@/types/illusion';

export const ponzo: IllusionDef = {
  slug: 'ponzo',
  name: 'Ponzo Illusion',
  category: 'geometric',
  tagline: 'Perspective fools size perception',
  description:
    'Two identical orange horizontal bars are placed between converging railroad-track lines. The upper bar appears significantly larger, even though both bars are the same length.',
  scienceExplanation:
    'The converging lines activate the brain\'s perspective-processing system, interpreting the scene as a 3D railway track receding into the distance. The upper bar appears farther away, so the brain scales it up via "size constancy" — if two objects project the same retinal size but one is farther, the farther one must be physically larger. The same mechanism that helps us judge real distances misfires on this flat image.',
  discoveredBy: 'Mario Ponzo',
  year: 1911,
  animated: false,
  parameters: [
    { name: 'barLength', label: 'Bar Length', min: 40, max: 140, step: 10, defaultValue: 80 },
    { name: 'convergence', label: 'Convergence', min: 20, max: 120, step: 10, defaultValue: 60 },
    { name: 'separation', label: 'Vertical Gap', min: 60, max: 180, step: 10, defaultValue: 110 },
  ],
  quizQuestion: 'Which orange bar appears longer?',
  quizOptions: ['The upper bar (farther in perspective)', 'The lower bar (closer in perspective)', 'They are identical in length'],
  quizCorrectIndex: 2,
  quizExplanation:
    'Both orange bars are exactly the same length! The converging "railroad tracks" trigger your brain\'s depth perception, causing it to perceive the upper bar as larger.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { barLength, convergence, separation } = params;
    const cx = width / 2;
    const cy = height / 2;
    const fg = isDark ? '#cbd5e1' : '#334155';
    const accent = '#f97316';
    const revealColor = '#22c55e';

    // Vanishing point near top
    const vpY = cy - height * 0.32;
    const baseLeft = cx - convergence - barLength / 2;
    const baseRight = cx + convergence + barLength / 2;
    const topLeft = cx - 6;
    const topRight = cx + 6;

    // Draw converging rail lines
    ctx.strokeStyle = fg;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(baseLeft, height - 20);
    ctx.lineTo(topLeft, vpY);
    ctx.moveTo(baseRight, height - 20);
    ctx.lineTo(topRight, vpY);
    ctx.stroke();

    // Draw cross-ties (perspective scaled)
    const numTies = 8;
    for (let i = 0; i < numTies; i++) {
      const t = i / numTies;
      const ty = height - 20 - t * (height - 20 - vpY);
      const lx = baseLeft + t * (topLeft - baseLeft);
      const rx = baseRight + t * (topRight - baseRight);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lx, ty);
      ctx.lineTo(rx, ty);
      ctx.stroke();
    }

    // Two horizontal bars at different vertical positions
    const yLow = cy + separation * 0.35;
    const yHigh = cy - separation * 0.35;

    function drawBar(y: number) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - barLength / 2, y);
      ctx.lineTo(cx + barLength / 2, y);
      ctx.stroke();
    }

    drawBar(yLow);
    drawBar(yHigh);

    if (reveal) {
      // Show measurement brackets
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - barLength / 2, yHigh - 14);
      ctx.lineTo(cx - barLength / 2, yLow + 14);
      ctx.moveTo(cx + barLength / 2, yHigh - 14);
      ctx.lineTo(cx + barLength / 2, yLow + 14);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('← Same length →', cx, yLow + 30);
    }
  },
};
