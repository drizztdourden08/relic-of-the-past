/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';

type Span = { first: number; count: number };

const colorSpan = (target: SpriteTargetRecord, palette: string): Span => {
  const source = target.palettes.find((candidate) => candidate.id === palette)?.source;
  return { first: source?.at ?? 1, count: source?.count ?? 0 };
};

export { colorSpan };
