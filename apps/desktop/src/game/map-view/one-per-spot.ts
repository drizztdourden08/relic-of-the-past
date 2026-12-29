/* @layer renderer-lib @kind logic */
import type { MapMark } from '@app/compounds/HudMap';

const NEAR = 2;

const onePerSpot = (marks: readonly MapMark[]): MapMark[] => marks.reduce<MapMark[]>((kept, mark) => {
  const at = kept.findIndex(({ x, y }) => Math.abs(x - mark.x) <= NEAR && Math.abs(y - mark.y) <= NEAR);
  if (at < 0) return [...kept, mark];
  return kept[at]?.kind === 'door' ? kept.map((old, index) => (index === at ? mark : old)) : kept;
}, []);

export { onePerSpot };
