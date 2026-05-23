import type { IllusionDef } from '@/types/illusion';

export const zollner: IllusionDef = {
  slug: 'zollner',
  name: 'Zöllner Illusion',
  category: 'geometric',
  tagline: 'Parallel lines that look tilted',
  description:
    'Several long diagonal lines — all exactly parallel to each other — appear to converge and diverge because of the short crosshatch lines drawn across them at different angles.',
  scienceExplanation:
    'Short crosshatch lines activate orientation-sensitive neurons in V1. These neurons respond to local orientation and induce a "contrast effect" on the perceived orientation of the long lines they cross. When crosshatches tilt one way, they make the long line appear to tilt the other way. This local-to-global interaction in orientation processing is similar to the Café Wall effect and may share the same V1 contrast mechanisms.',
  discoveredBy: 'Johann Karl Friedrich Zöllner',
  year: 1860,
  animated: false,
  parameters: [
    { name: 'numLines', label: 'Long Lines', min: 3, max: 7, step: 1, defaultValue: 5 },
    { name: 'crossAngle', label: 'Cross Angle', min: 20, max: 80, step: 5, defaultValue: 45, unit: '°' },
    { name: 'crossSpacing', label: 'Cross Spacing', min: 10, max: 30, step: 2, defaultValue: 18 },
    { name: 'crossLength', label: 'Cross Length', min: 8, max: 24, step: 2, defaultValue: 14 },
  ],
  quizQuestion: 'Are the long diagonal lines parallel to each other?',
  quizOptions: ['No — they converge and diverge like a herringbone', 'Yes — they are all perfectly parallel'],
  quizCorrectIndex: 1,
  quizExplanation:
    'Every long line is perfectly parallel! The crosshatch pattern at alternating angles tricks your orientation-detection neurons into perceiving a tilt.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { numLines, crossAngle, crossSpacing, crossLength } = params;
    const fg = isDark ? '#e2e8f0' : '#1e293b';
    const cross = isDark ? '#64748b' : '#94a3b8';
    const revealColor = '#22c55e';
    const crossRad = (crossAngle * Math.PI) / 180;

    const lineAngle = -20 * (Math.PI / 180);
    const spacing = height / (numLines + 1);

    ctx.strokeStyle = fg;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    for (let i = 0; i < numLines; i++) {
      const y = spacing * (i + 1);
      const x1 = -50;
      const x2 = width + 50;
      const dx = x2 - x1;
      const dy = dx * Math.tan(lineAngle);

      // Draw main long line
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y + dy);
      ctx.stroke();

      // Draw crosshatch lines at alternating angles
      const dir = i % 2 === 0 ? 1 : -1;
      const effAngle = dir * crossRad;
      const totalLen = Math.sqrt(dx * dx + dy * dy);
      const numCross = Math.floor(totalLen / crossSpacing);

      ctx.strokeStyle = cross;
      ctx.lineWidth = 1.5;

      for (let j = 0; j < numCross; j++) {
        const t = j / numCross;
        const px = x1 + t * dx;
        const py = y + t * dy;
        // perpendicular direction + cross angle
        const nx = Math.cos(lineAngle + Math.PI / 2 + effAngle) * crossLength;
        const ny = Math.sin(lineAngle + Math.PI / 2 + effAngle) * crossLength;
        ctx.beginPath();
        ctx.moveTo(px - nx, py - ny);
        ctx.lineTo(px + nx, py + ny);
        ctx.stroke();
      }
    }

    if (reveal) {
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 4]);
      for (let i = 0; i < numLines; i++) {
        const y = spacing * (i + 1);
        const x1 = 10;
        const x2 = width - 10;
        const dy = (x2 - x1) * Math.tan(lineAngle);
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y + dy);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('← All lines are parallel →', width / 2, height - 10);
    }
  },
};
