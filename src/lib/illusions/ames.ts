import type { IllusionDef } from '@/types/illusion';

export const ames: IllusionDef = {
  slug: 'ames-room',
  name: 'Ames Room Distortion',
  category: 'cognitive',
  tagline: 'Perspective reframes perceived size',
  description:
    'Two identical figures standing in different corners of a trapezoidal room appear to be drastically different in size. The figure on the right looks like a giant next to a tiny person on the left.',
  scienceExplanation:
    'The Ames Room exploits monocular depth cues. The room is shaped like a trapezoid, not a rectangle, but it is designed to look rectangular from a specific viewpoint. The visual system assumes the room is rectangular (a lifetime-learned prior) and must resolve the apparent size difference by scaling the figures rather than questioning the room\'s shape. This demonstrates how deeply assumptions about environmental geometry are baked into size perception.',
  discoveredBy: 'Adalbert Ames Jr.',
  year: 1946,
  animated: false,
  parameters: [
    { name: 'distortion', label: 'Room Distortion', min: 10, max: 80, step: 5, defaultValue: 40 },
    { name: 'figureSize', label: 'Base Figure Size', min: 20, max: 50, step: 5, defaultValue: 32 },
  ],
  quizQuestion: 'Are the two figures the same actual height?',
  quizOptions: ['No — the right figure is clearly much taller', 'Yes — they are drawn exactly the same height'],
  quizCorrectIndex: 1,
  quizExplanation:
    'Both figures are drawn at identical heights! The trapezoidal "room" perspective makes the right one look like a giant.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { distortion, figureSize } = params;
    const cx = width / 2;
    const bg = isDark ? '#1e293b' : '#f1f5f9';
    const wallColor = isDark ? '#334155' : '#e2e8f0';
    const floorColor = isDark ? '#0f172a' : '#cbd5e1';
    const personColor = '#f97316';
    const revealColor = '#22c55e';

    // Room trapezoid - looks like a rectangle from front
    const d = distortion;
    const roomPoints = {
      frontTopL: { x: cx * 0.3, y: height * 0.15 },
      frontTopR: { x: cx * 1.7, y: height * 0.15 },
      frontBotL: { x: cx * 0.3, y: height * 0.85 },
      frontBotR: { x: cx * 1.7, y: height * 0.85 },
      backTopL: { x: cx * 0.55 - d, y: height * 0.3 },
      backTopR: { x: cx * 1.45 + d, y: height * 0.3 },
      backBotL: { x: cx * 0.55 - d, y: height * 0.72 },
      backBotR: { x: cx * 1.45 + d, y: height * 0.72 },
    };

    const { frontTopL, frontTopR, frontBotL, frontBotR, backTopL, backTopR, backBotL, backBotR } = roomPoints;

    // Floor
    ctx.fillStyle = floorColor;
    ctx.beginPath();
    ctx.moveTo(frontBotL.x, frontBotL.y);
    ctx.lineTo(frontBotR.x, frontBotR.y);
    ctx.lineTo(backBotR.x, backBotR.y);
    ctx.lineTo(backBotL.x, backBotL.y);
    ctx.closePath();
    ctx.fill();

    // Back wall
    ctx.fillStyle = wallColor;
    ctx.beginPath();
    ctx.moveTo(backTopL.x, backTopL.y);
    ctx.lineTo(backTopR.x, backTopR.y);
    ctx.lineTo(backBotR.x, backBotR.y);
    ctx.lineTo(backBotL.x, backBotL.y);
    ctx.closePath();
    ctx.fill();

    // Left wall
    ctx.fillStyle = isDark ? '#253347' : '#dde4ed';
    ctx.beginPath();
    ctx.moveTo(frontTopL.x, frontTopL.y);
    ctx.lineTo(backTopL.x, backTopL.y);
    ctx.lineTo(backBotL.x, backBotL.y);
    ctx.lineTo(frontBotL.x, frontBotL.y);
    ctx.closePath();
    ctx.fill();

    // Right wall
    ctx.fillStyle = isDark ? '#1e2d3d' : '#e8edf4';
    ctx.beginPath();
    ctx.moveTo(frontTopR.x, frontTopR.y);
    ctx.lineTo(backTopR.x, backTopR.y);
    ctx.lineTo(backBotR.x, backBotR.y);
    ctx.lineTo(frontBotR.x, frontBotR.y);
    ctx.closePath();
    ctx.fill();

    // Outline
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(frontTopL.x, frontTopL.y, frontTopR.x - frontTopL.x, frontBotL.y - frontTopL.y);
    ctx.beginPath();
    ctx.moveTo(frontTopL.x, frontTopL.y); ctx.lineTo(backTopL.x, backTopL.y);
    ctx.moveTo(frontTopR.x, frontTopR.y); ctx.lineTo(backTopR.x, backTopR.y);
    ctx.moveTo(frontBotL.x, frontBotL.y); ctx.lineTo(backBotL.x, backBotL.y);
    ctx.moveTo(frontBotR.x, frontBotR.y); ctx.lineTo(backBotR.x, backBotR.y);
    ctx.stroke();

    // Two figures — same height, different depth positions
    function drawPerson(x: number, floorY: number, size: number, label: string) {
      // body
      ctx.fillStyle = personColor;
      ctx.fillRect(x - size * 0.2, floorY - size, size * 0.4, size * 0.65);
      // head
      ctx.beginPath();
      ctx.arc(x, floorY - size - size * 0.18, size * 0.18, 0, Math.PI * 2);
      ctx.fill();
      // legs
      ctx.lineWidth = size * 0.1;
      ctx.strokeStyle = personColor;
      ctx.beginPath();
      ctx.moveTo(x - size * 0.1, floorY - size * 0.35);
      ctx.lineTo(x - size * 0.15, floorY);
      ctx.moveTo(x + size * 0.1, floorY - size * 0.35);
      ctx.lineTo(x + size * 0.15, floorY);
      ctx.stroke();
      // label
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `bold ${Math.max(10, size * 0.3)}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x, floorY + 16);
    }

    // Left person — at the far (smaller) end
    const leftFloorY = backBotL.y - 4;
    drawPerson(backBotL.x + (backBotR.x - backBotL.x) * 0.2, leftFloorY, figureSize, 'A');

    // Right person — at the near (larger) end
    const rightFloorY = backBotR.y - 4;
    drawPerson(backBotL.x + (backBotR.x - backBotL.x) * 0.8, rightFloorY, figureSize, 'B');

    void bg;

    if (reveal) {
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      // Show equal heights
      ctx.beginPath();
      ctx.moveTo(backBotL.x + 8, leftFloorY - figureSize * 1.38);
      ctx.lineTo(backBotL.x + 8, leftFloorY);
      ctx.moveTo(backBotL.x + (backBotR.x - backBotL.x) * 0.8 + figureSize * 0.4, rightFloorY - figureSize * 1.38);
      ctx.lineTo(backBotL.x + (backBotR.x - backBotL.x) * 0.8 + figureSize * 0.4, rightFloorY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = revealColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('← Drawn at identical height →', cx, height - 8);
    }
  },
};
