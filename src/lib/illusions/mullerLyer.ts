import type { IllusionDef } from '@/types/illusion';

export const mullerLyer: IllusionDef = {
  slug: 'muller-lyer',
  name: 'Müller-Lyer Illusion',
  category: 'geometric',
  tagline: 'Equal lines that look unequal',
  description:
    'Two horizontal lines of identical length appear to be different sizes based solely on the direction of the arrow fins at their ends.',
  scienceExplanation:
    'The brain interprets the arrow fins as depth cues from a 3D environment. Outward-pointing fins (like the corner of a room seen from inside) signal that the line represents a far edge, making it appear longer. Inward-pointing fins (like the corner of a building seen from outside) signal a near edge, making the line appear shorter. This is a misapplication of size constancy — our depth-processing system fires even in a 2D context.',
  discoveredBy: 'Franz Carl Müller-Lyer',
  year: 1889,
  animated: false,
  parameters: [
    { name: 'lineLength', label: 'Line Length', min: 80, max: 220, step: 10, defaultValue: 150 },
    { name: 'arrowLen', label: 'Arrow Length', min: 10, max: 60, step: 5, defaultValue: 30 },
    { name: 'arrowAngle', label: 'Arrow Angle', min: 15, max: 75, step: 5, defaultValue: 40, unit: '°' },
  ],
  quizQuestion: 'Which horizontal line shaft appears longer?',
  quizOptions: ['Top line (with outward arrows ←→)', 'Bottom line (with inward arrows →←)', 'They are the same length'],
  quizCorrectIndex: 2,
  quizExplanation:
    'Both line shafts are exactly the same length! The arrow fins trick your brain into perceiving depth cues, making the top line appear longer.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { lineLength, arrowLen, arrowAngle } = params;
    const cx = width / 2;
    const lineY1 = height * 0.35;
    const lineY2 = height * 0.65;
    const angleRad = (arrowAngle * Math.PI) / 180;
    const fg = isDark ? '#e2e8f0' : '#1e293b';
    const accent = '#f97316';
    const revealColor = '#22c55e';

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function drawLine(y: number, outward: boolean) {
      const x1 = cx - lineLength / 2;
      const x2 = cx + lineLength / 2;
      // shaft
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();

      const dir = outward ? 1 : -1;
      // left fins
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x1 + dir * arrowLen * Math.cos(angleRad), y - arrowLen * Math.sin(angleRad));
      ctx.moveTo(x1, y);
      ctx.lineTo(x1 + dir * arrowLen * Math.cos(angleRad), y + arrowLen * Math.sin(angleRad));
      ctx.stroke();
      // right fins
      ctx.beginPath();
      ctx.moveTo(x2, y);
      ctx.lineTo(x2 - dir * arrowLen * Math.cos(angleRad), y - arrowLen * Math.sin(angleRad));
      ctx.moveTo(x2, y);
      ctx.lineTo(x2 - dir * arrowLen * Math.cos(angleRad), y + arrowLen * Math.sin(angleRad));
      ctx.stroke();
    }

    // Label A
    ctx.fillStyle = fg;
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('A', cx - lineLength / 2 - 24, lineY1 + 5);
    // Label B
    ctx.fillText('B', cx - lineLength / 2 - 24, lineY2 + 5);

    drawLine(lineY1, true);  // outward: appears longer
    drawLine(lineY2, false); // inward: appears shorter

    if (reveal) {
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      // draw vertical brackets showing equal length
      const x1 = cx - lineLength / 2;
      const x2 = cx + lineLength / 2;
      ctx.beginPath();
      ctx.moveTo(x1, lineY1 - 18);
      ctx.lineTo(x1, lineY2 + 18);
      ctx.moveTo(x2, lineY1 - 18);
      ctx.lineTo(x2, lineY2 + 18);
      ctx.stroke();
      ctx.setLineDash([]);

      // Horizontal measurement bars
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, lineY1 - 18);
      ctx.lineTo(x1 + 8, lineY1 - 18);
      ctx.moveTo(x1, lineY2 + 18);
      ctx.lineTo(x1 + 8, lineY2 + 18);
      ctx.moveTo(x2, lineY1 - 18);
      ctx.lineTo(x2 - 8, lineY1 - 18);
      ctx.moveTo(x2, lineY2 + 18);
      ctx.lineTo(x2 - 8, lineY2 + 18);
      ctx.stroke();

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('← Same length →', cx, lineY2 + 40);

      // accent bar showing equal shaft
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.moveTo(x1, lineY1);
      ctx.lineTo(x2, lineY1);
      ctx.moveTo(x1, lineY2);
      ctx.lineTo(x2, lineY2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  },
};
