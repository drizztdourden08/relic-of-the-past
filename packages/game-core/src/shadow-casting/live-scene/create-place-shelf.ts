/* @layer bridge-wasm @kind logic */
import type { ShadowRenderer } from '../renderer';
import { KEPT_PLACES } from './live-scene.constants';
import type { LivePlace, PlaceShelf } from './live-scene.type';

const others = (list: readonly LivePlace[], { area }: LivePlace): LivePlace[] => list.filter((place) => place.area !== area);

const createPlaceShelf = (renderer: ShadowRenderer): PlaceShelf => {
  const now: { places: readonly LivePlace[]; kept: readonly LivePlace[] } = { places: [], kept: [] };
  const keep = (place: LivePlace): void => { now.kept = [...others(now.kept, place), place].slice(-KEPT_PLACES); };
  const show = (places: readonly LivePlace[]): void => {
    now.places = places;
    renderer.setScenes(places.map(({ scene }) => scene));
  };
  return {
    shown: () => now.places,
    kept: () => now.kept,
    show,
    arrive: (place) => {
      keep(place);
      show([...others(now.places, place).slice(-1), place]);
    },
    replace: (before, place) => {
      keep(place);
      now.places = now.places.map((known) => (known === before ? place : known));
    },
  };
};

export { createPlaceShelf };
