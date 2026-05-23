import type { IllusionDef } from '@/types/illusion';

export const kanizsa: IllusionDef = {
  slug: 'kanizsa-triangle',
  name: 'Kanizsa Triangle',
  category: 'figure-ground',
  tagline: 'A triangle that isn\'t there',
  description:
    'Three Pac-Man-like shapes are arranged to suggest the corners of a triangle. Most observers clearly perceive a bright white triangle in the center — yet no triangle outline is drawn anywhere in the image.',
  scienceExplanation:
    'The brain uses Gestalt principles of "good continuation" and "closure" to complete contours that are partially occluded. Illusory contours like these activate the same V2 and V4 neurons that respond to real edges. The illusory triangle also appears slightly brighter than the surrounding background — an effect of lateral inhibition in the retina boosting perceived contrast at implied edges.',
  discoveredBy: 'Gaetano Kanizsa',
  year: 1955,
  animated: false,
  parameters: [
    { name: 'size', label: 'Triangle Size', min: 60, max: 160, step: 10, defaultValue: 110 },
    { name: 'circleRadius', label: 'Circle Radius', min: 20, max: 55, step: 5, defaultValue: 36 },
    { name: 'gapAngle', label: 'Gap Angle', min: 30, max: 100, step: 5, defaultValue: 60, unit: '°' },
  ],
  quizQuestion: 'Do you perceive a bright white triangle in the center of the image?',
  quizOptions: ['Yes — I see a clear white triangle', 'No — I only see three Pac-Man shapes'],
  quizCorrectIndex: 0,
  quizExplanation:
    'Almost everyone perceives the triangle! It\'s an "illusory contour" — your brain completes the missing edges to form a shape that doesn\'t technically exist.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { size, circleRadius, gapAngle } = params;
    const cx = width / 2;
    const cy = height / 2 + size * 0.05;
    const bg = isDark ? '#0f172a' : '#f8fafc';
    const fg = isDark ? '#e2e8f0' : '#1e293b';

    // Triangle vertices (equilateral, pointing up)
    const h = (size * Math.sqrt(3)) / 2;
    const vertices = [
      { x: cx, y: cy - (2 * h) / 3 },           // top
      { x: cx - size / 2, y: cy + h / 3 },      // bottom-left
      { x: cx + size / 2, y: cy + h / 3 },      // bottom-right
    ];

    // Angles from each vertex toward triangle center
    const centerAngles = [
      Math.PI / 2,        // top vertex: gap opens downward
      -Math.PI / 6,       // bottom-left: gap opens to upper-right
      (7 * Math.PI) / 6, // bottom-right: gap opens to upper-left
    ];

    const halfGap = ((gapAngle / 2) * Math.PI) / 180;

    ctx.fillStyle = isDark ? '#f0f9ff' : '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Draw three pacman discs
    vertices.forEach((v, i) => {
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.arc(v.x, v.y, circleRadius, centerAngles[i] + halfGap, centerAngles[i] - halfGap + Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = fg;
      ctx.fill();
    });

    if (reveal) {
      // Draw the actual triangle outline
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.moveTo(vertices[0].x, vertices[0].y);
      ctx.lineTo(vertices[1].x, vertices[1].y);
      ctx.lineTo(vertices[2].x, vertices[2].y);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.shadowColor = isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)';
      ctx.shadowBlur = 4;
      ctx.fillText('← No real triangle exists →', cx, height - 12);
      ctx.shadowBlur = 0;
    }

    // restore background color
    void bg;
  },
};
