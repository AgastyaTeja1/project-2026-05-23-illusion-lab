import type { IllusionDef } from '@/types/illusion';

export const hering: IllusionDef = {
  slug: 'hering',
  name: 'Hering Illusion',
  category: 'geometric',
  tagline: 'Straight lines warped by radiating spokes',
  description:
    'Two perfectly straight vertical lines are placed against a background of lines radiating from a central point. The vertical lines appear to bow outward, as if they are curved.',
  scienceExplanation:
    'The radiating lines create an impression of perspective — similar to looking down a point source. The visual cortex applies a compensating distortion, anticipating the curvature you\'d expect of straight lines converging at a real vanishing point. This "perceptual overshoot" bows the actual straight lines in the opposite direction. The effect demonstrates how context-driven predictive coding in the visual system can distort basic geometric properties.',
  discoveredBy: 'Ewald Hering',
  year: 1861,
  animated: false,
  parameters: [
    { name: 'numSpokes', label: 'Spoke Count', min: 8, max: 32, step: 4, defaultValue: 20 },
    { name: 'lineOffset', label: 'Line Offset', min: 20, max: 100, step: 10, defaultValue: 55 },
    { name: 'spokeLength', label: 'Spoke Length', min: 80, max: 200, step: 10, defaultValue: 150 },
  ],
  quizQuestion: 'Are the two vertical red lines straight?',
  quizOptions: ['No — they bow outward and appear curved', 'Yes — they are perfectly straight vertical lines'],
  quizCorrectIndex: 1,
  quizExplanation:
    'Both red lines are perfectly straight! The radiating spoke pattern tricks your visual cortex into applying a perspective correction that doesn\'t apply here.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { numSpokes, lineOffset, spokeLength } = params;
    const cx = width / 2;
    const cy = height / 2;
    const spokeColor = isDark ? '#334155' : '#cbd5e1';
    const lineColor = '#ef4444';
    const revealColor = '#22c55e';

    // Draw spokes
    ctx.strokeStyle = spokeColor;
    ctx.lineWidth = 1;
    for (let i = 0; i < numSpokes; i++) {
      const angle = (2 * Math.PI * i) / numSpokes;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + spokeLength * Math.cos(angle), cy + spokeLength * Math.sin(angle));
      ctx.stroke();
    }

    // Draw two straight vertical lines
    const x1 = cx - lineOffset;
    const x2 = cx + lineOffset;
    const lineTop = cy - spokeLength * 0.65;
    const lineBot = cy + spokeLength * 0.65;

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, lineTop);
    ctx.lineTo(x1, lineBot);
    ctx.moveTo(x2, lineTop);
    ctx.lineTo(x2, lineBot);
    ctx.stroke();

    if (reveal) {
      // Highlight lines in green with dashes
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, lineTop - 10);
      ctx.lineTo(x1, lineBot + 10);
      ctx.moveTo(x2, lineTop - 10);
      ctx.lineTo(x2, lineBot + 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // horizontal check line
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x1 - 10, cy);
      ctx.lineTo(x2 + 10, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('← Perfectly straight lines →', cx, lineBot + 28);
    }
  },
};
