import type { IllusionDef } from '@/types/illusion';
import { mullerLyer } from './mullerLyer';
import { cafeWall } from './cafeWall';
import { kanizsa } from './kanizsa';
import { ponzo } from './ponzo';
import { ebbinghaus } from './ebbinghaus';
import { hering } from './hering';
import { hermannGrid } from './hermannGrid';
import { zollner } from './zollner';
import { whitesIllusion } from './whitesIllusion';
import { peripheralDrift } from './peripheralDrift';
import { ames } from './ames';

export const ILLUSIONS: IllusionDef[] = [
  mullerLyer,
  cafeWall,
  kanizsa,
  ponzo,
  ebbinghaus,
  hering,
  hermannGrid,
  zollner,
  whitesIllusion,
  peripheralDrift,
  ames,
];

export function getIllusion(slug: string): IllusionDef | undefined {
  return ILLUSIONS.find((i) => i.slug === slug);
}

export const CATEGORY_LABELS: Record<string, string> = {
  geometric: 'Geometric',
  'color-contrast': 'Color & Contrast',
  motion: 'Motion',
  cognitive: 'Cognitive',
  'figure-ground': 'Figure & Ground',
};
