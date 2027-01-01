/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { HeightSource, KnownPlace } from './live-water.type';

const withHeights = (place: KnownPlace, tiles: AreaTiles | null, { project, builder, isAhead = false }: HeightSource): KnownPlace => {
  if (place.hasHeights) return place;
  const screen = place.isRoom ? undefined : project?.screens[place.key];
  if (!project || !tiles || !screen?.isFinished) return { ...place, hasHeights: true };
  const built = builder.of({ area: place.key, project, tiles, isAhead });
  if (!built) return place;
  return { ...place, hasHeights: true, grounds: place.grounds.map((ground) => ({ ...ground, heights: built.aboveWater })) };
};

export { withHeights };
