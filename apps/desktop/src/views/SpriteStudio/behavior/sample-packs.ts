/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioPack, StudioReplacement } from '../SpriteStudio.type';
import { SAMPLE_AUTHOR, SAMPLE_BUILDINGS, SAMPLE_COLORS, SAMPLE_LICENSE } from './sample-host.constants';

const recolor = (target: SpriteTargetRecord, shift: number): StudioReplacement => {
  const colors = SAMPLE_COLORS.map((_, index) => SAMPLE_COLORS[(index + shift) % SAMPLE_COLORS.length]);
  const first = target.palettes[0];
  return { target: target.id, cells: {}, palettes: first ? { [first.id]: colors } : {} };
};

const BASE = { author: SAMPLE_AUTHOR, version: '1.0.0', license: SAMPLE_LICENSE, description: '', roomPatches: [] };

const samplePacks = (targets: readonly SpriteTargetRecord[]): StudioPack[] => {
  const picks = (from: number, count: number, shift: number) => targets.slice(from, from + count).map((target) => recolor(target, shift));
  return [
    { ...BASE, id: 'pack-my-court', name: 'My court (sample)', origin: 'mine', on: true, edited: true, mayRepackage: true, replacements: picks(0, 2, 0) },
    { ...BASE, id: 'pack-village-faces', name: 'Village faces (sample)', origin: 'hookshop', on: true, edited: false, mayRepackage: true, replacements: picks(1, 3, 5) },
    {
      ...BASE,
      id: 'pack-bright-items',
      name: 'Bright items (sample)',
      origin: 'hookshop',
      on: false,
      edited: false,
      mayRepackage: false,
      replacements: picks(4, 1, 9),
      roomPatches: SAMPLE_BUILDINGS.map((building) => building.id),
    },
  ];
};

export { samplePacks };
