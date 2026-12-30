/* @layer renderer-lib @kind logic */
import type { MapScreenView, SpecialPlace } from '@rotp/game-data';

const inPlace = (view: MapScreenView, place: SpecialPlace | null): MapScreenView => {
  if (!place) return view;
  const { from, to, tall } = place;
  const isInside = ({ at: [x, y] }: { at: readonly [number, number] }): boolean => x >= from && x < to && y < tall;
  return {
    ...view,
    rows: view.rows.slice(0, tall).map((row) => `${' '.repeat(from)}${row.slice(from, to)}`),
    entrances: view.entrances.filter(isInside),
    holes: view.holes.filter(isInside),
  };
};

export { inPlace };
