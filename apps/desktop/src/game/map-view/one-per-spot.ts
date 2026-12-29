/* @layer renderer-lib @kind logic */
interface Spot { kind: string; x: number; y: number }

const NEAR = 2;

const onePerSpot = <T extends Spot>(spots: readonly T[], weakest: T['kind']): T[] => spots.reduce<T[]>((kept, spot) => {
  const at = kept.findIndex(({ x, y }) => Math.abs(x - spot.x) <= NEAR && Math.abs(y - spot.y) <= NEAR);
  if (at < 0) return [...kept, spot];
  return kept[at]?.kind === weakest ? kept.map((old, index) => (index === at ? spot : old)) : kept;
}, []);

export { onePerSpot };
