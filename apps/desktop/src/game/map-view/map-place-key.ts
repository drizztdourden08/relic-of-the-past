/* @layer renderer-lib @kind logic */
import type { MapPlace } from './map-view.type';

const mapPlaceKey = (place: MapPlace): string => (
  place.kind === 'outdoor' ? place.key : [place.kind, place.kind === 'dungeon' ? place.key : '', place.room].join(':')
);

export { mapPlaceKey };
