/* @layer renderer-components @kind logic */
import { paletteSpan } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';

type Span = { first: number; count: number };

const colorSpan = (target: SpriteTargetRecord, palette: string): Span => {
  const known = target.palettes.find((candidate) => candidate.id === palette);
  return known ? paletteSpan(known) : { first: 1, count: 0 };
};

export { colorSpan };
