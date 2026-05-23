import type { IllusionDef } from '@/types/illusion';

export const peripheralDrift: IllusionDef = {
  slug: 'peripheral-drift',
  name: 'Peripheral Drift',
  category: 'motion',
  tagline: 'A static image that appears to move',
  description:
    'This static image of concentric rings with specific luminance gradients appears to rotate or drift when viewed peripherally. When you look directly at any part, the motion stops.',
  scienceExplanation:
    'The illusion exploits asymmetric luminance gradients in the peripheral visual field. The peripheral retina processes motion through magnocellular (M) pathways that are more sensitive to luminance differences. Microsaccades — tiny involuntary eye movements — repeatedly sweep the gradient across motion-sensitive receptors in a consistent direction, generating genuine neural motion signals. The fovea has fewer M-pathway cells, so direct gaze suppresses the effect.',
  discoveredBy: 'Baingio Pinna & Gavin Brelstaff',
  year: 2000,
  animated: true,
  parameters: [
    { name: 'numRings', label: 'Ring Count', min: 3, max: 8, step: 1, defaultValue: 5 },
    { name: 'speed', label: 'Animation Speed', min: 0, max: 3, step: 0.5, defaultValue: 0 },
    { name: 'segmentCount', label: 'Segments', min: 12, max: 40, step: 4, defaultValue: 24 },
  ],
  quizQuestion: 'Does the image appear to move or rotate when you look at the edges?',
  quizOptions: ['Yes — the rings seem to drift or rotate', "No — it looks completely static"],
  quizCorrectIndex: 0,
  quizExplanation:
    'The image is completely static — no animation is running! Microsaccades sweep the asymmetric gradients across your motion-sensitive peripheral retina, generating a real motion signal.',
  render({ ctx, params, width, height, isDark }) {
    const { numRings, segmentCount } = params;
    const cx = width / 2;
    const cy = height / 2;
    const maxR = Math.min(width, height) * 0.46;

    for (let ring = 0; ring < numRings; ring++) {
      const r1 = (ring / numRings) * maxR;
      const r2 = ((ring + 1) / numRings) * maxR;
      const mid = (r1 + r2) / 2;
      const ringDir = ring % 2 === 0 ? 1 : -1;

      for (let seg = 0; seg < segmentCount; seg++) {
        const a1 = (2 * Math.PI * seg) / segmentCount;
        const a2 = (2 * Math.PI * (seg + 1)) / segmentCount;
        const segDir = (seg % 2 === 0 ? 1 : -1) * ringDir;

        // Asymmetric gradient: black → white → gray in one direction
        const colors = segDir > 0
          ? ['#000000', '#ffffff', '#808080']
          : ['#ffffff', '#000000', '#808080'];

        const thirds = 3;
        for (let t = 0; t < thirds; t++) {
          const ta1 = a1 + (t / thirds) * (a2 - a1);
          const ta2 = a1 + ((t + 1) / thirds) * (a2 - a1);
          const gradient = ctx.createRadialGradient(cx, cy, r1, cx, cy, r2);
          gradient.addColorStop(0, colors[t]);
          gradient.addColorStop(1, colors[(t + 1) % thirds]);

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r2, ta1, ta2);
          ctx.arc(cx, cy, r1, ta2, ta1, true);
          ctx.closePath();

          // Use solid colors for simplicity
          ctx.fillStyle = colors[t];
          ctx.fill();
          void gradient;
        }
      }

      // Ring separator
      ctx.beginPath();
      ctx.arc(cx, cy, mid, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? '#1e293b' : '#f8fafc';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Center circle
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ef4444';
    ctx.fill();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Look at the edges — do they move?', cx, height - 10);
  },
};
