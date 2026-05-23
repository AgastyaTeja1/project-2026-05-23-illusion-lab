import type { IllusionDef } from '@/types/illusion';

export const ebbinghaus: IllusionDef = {
  slug: 'ebbinghaus',
  name: 'Ebbinghaus Illusion',
  category: 'geometric',
  tagline: 'Context changes perceived size',
  description:
    'Two orange circles of identical size are placed side by side. The one surrounded by large circles appears noticeably smaller than the one surrounded by small circles.',
  scienceExplanation:
    'This is a classic example of size contrast — our visual system judges the size of an object relative to its context. When surrounded by large objects, something appears smaller; when surrounded by small objects, it appears larger. This happens because neurons in V1 and beyond have receptive fields that respond to relative contrast. The effect also influences action-related judgments in the dorsal stream differently than perceptual judgments in the ventral stream, suggesting it\'s partly a higher-level cognitive phenomenon.',
  discoveredBy: 'Hermann Ebbinghaus',
  year: 1902,
  animated: false,
  parameters: [
    { name: 'centerRadius', label: 'Center Size', min: 15, max: 45, step: 5, defaultValue: 28 },
    { name: 'outerSmall', label: 'Small Circle Size', min: 6, max: 18, step: 2, defaultValue: 10 },
    { name: 'outerLarge', label: 'Large Circle Size', min: 22, max: 55, step: 3, defaultValue: 38 },
    { name: 'outerCount', label: 'Outer Count', min: 4, max: 10, step: 1, defaultValue: 6 },
  ],
  quizQuestion: 'Which central orange circle appears larger?',
  quizOptions: [
    'Left (surrounded by small circles)',
    'Right (surrounded by large circles)',
    'They are the same size',
  ],
  quizCorrectIndex: 2,
  quizExplanation:
    'Both orange circles are identical! Context is everything — the surrounding circles make the same size look completely different.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { centerRadius, outerSmall, outerLarge, outerCount } = params;
    const cy = height / 2;
    const spacing = Math.max(outerLarge * 2 + centerRadius + 20, 80);
    const cx1 = width / 2 - spacing;
    const cx2 = width / 2 + spacing;
    const outerColor = isDark ? '#94a3b8' : '#64748b';
    const accent = '#f97316';
    const revealColor = '#22c55e';

    function drawCircleCluster(cx: number, r: number, outerR: number) {
      const dist = r + outerR + 8;
      for (let i = 0; i < outerCount; i++) {
        const angle = (2 * Math.PI * i) / outerCount;
        const ox = cx + dist * Math.cos(angle);
        const oy = cy + dist * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(ox, oy, outerR, 0, Math.PI * 2);
        ctx.fillStyle = outerColor;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }

    drawCircleCluster(cx1, centerRadius, outerSmall);
    drawCircleCluster(cx2, centerRadius, outerLarge);

    // Labels
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('A', cx1, cy + centerRadius + outerSmall * 2 + 24);
    ctx.fillText('B', cx2, cy + centerRadius + outerLarge + 24);

    if (reveal) {
      // Draw measurement circles
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(cx1, cy, centerRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx2, cy, centerRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // connecting line showing equal radii
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx1, cy);
      ctx.lineTo(cx1 + centerRadius, cy);
      ctx.moveTo(cx2, cy);
      ctx.lineTo(cx2 + centerRadius, cy);
      ctx.stroke();

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('Same radius!', width / 2, height - 12);
    }
  },
};
