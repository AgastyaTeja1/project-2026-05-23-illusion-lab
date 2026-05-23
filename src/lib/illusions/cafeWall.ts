import type { IllusionDef } from '@/types/illusion';

export const cafeWall: IllusionDef = {
  slug: 'cafe-wall',
  name: 'Café Wall Illusion',
  category: 'geometric',
  tagline: 'Perfectly straight lines that look slanted',
  description:
    'Rows of alternating black and white tiles, offset by half a tile, are separated by thin gray mortar lines. The mortar lines appear to slope, forming a wedge shape — yet every single line is perfectly horizontal and parallel.',
  scienceExplanation:
    'The visual system detects local orientation from the contrast edges near each mortar line segment. Where a white tile sits above a black tile, the local edge signals a "slant" in one direction; where black sits above white, it signals the opposite. These conflicting local signals are integrated by orientation-sensitive cells in V1, biasing perception of the global line angle. The thin, intermediate-gray mortar is critical — with black or white mortar the illusion disappears.',
  discoveredBy: 'Richard Gregory (observed at a Bristol café)',
  year: 1979,
  animated: false,
  parameters: [
    { name: 'tileSize', label: 'Tile Size', min: 20, max: 60, step: 5, defaultValue: 36 },
    { name: 'mortarWidth', label: 'Mortar Width', min: 1, max: 8, step: 1, defaultValue: 3 },
    { name: 'offset', label: 'Row Offset', min: 0, max: 100, step: 5, defaultValue: 50, unit: '%' },
  ],
  quizQuestion: 'Are the horizontal mortar lines between the tile rows straight and parallel?',
  quizOptions: ['No — they slope and form wedges', 'Yes — they are perfectly straight and parallel'],
  quizCorrectIndex: 1,
  quizExplanation:
    'Every mortar line is perfectly horizontal! The contrast between adjacent tiles fools your brain into seeing slants.',
  render({ ctx, params, reveal, width, height, isDark }) {
    const { tileSize, mortarWidth, offset } = params;
    const offsetPx = (tileSize * offset) / 100;
    const mortarGray = isDark ? '#6b7280' : '#9ca3af';
    const revealColor = '#22c55e';

    const cols = Math.ceil(width / tileSize) + 2;
    const totalHeight = height;
    let row = 0;
    let y = 0;

    while (y < totalHeight) {
      const rowOffset = (row % 2 === 0 ? 0 : offsetPx) - tileSize;
      for (let col = 0; col < cols; col++) {
        const x = col * tileSize + rowOffset;
        const isBlack = (col + row) % 2 === 0;
        ctx.fillStyle = isBlack ? '#1e293b' : '#f8fafc';
        ctx.fillRect(x, y, tileSize, tileSize);
      }
      // mortar line
      ctx.fillStyle = mortarGray;
      ctx.fillRect(0, y + tileSize, width, mortarWidth);
      y += tileSize + mortarWidth;
      row++;
    }

    if (reveal) {
      // Draw red horizontal lines over the mortar to show they're straight
      ctx.strokeStyle = revealColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 6]);
      let ry = tileSize;
      const rowCount = Math.ceil(totalHeight / (tileSize + mortarWidth));
      for (let i = 0; i < rowCount; i++) {
        ctx.beginPath();
        ctx.moveTo(0, ry + mortarWidth / 2);
        ctx.lineTo(width, ry + mortarWidth / 2);
        ctx.stroke();
        ry += tileSize + mortarWidth;
      }
      ctx.setLineDash([]);
      ctx.fillStyle = revealColor;
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.fillText('← Perfectly straight lines →', width / 2, height - 12);
      ctx.shadowBlur = 0;
    }
  },
};
