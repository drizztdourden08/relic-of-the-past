/* @layer bridge-wasm @kind logic */
import type { ShadowRenderer } from '../renderer';
import type { LivePlace, PlaceShelf } from './live-scene.type';

const createPlaceShelf = (renderer: ShadowRenderer): PlaceShelf => {
  const now: { places: readonly LivePlace[] } = { places: [] };
  const show = (places: readonly LivePlace[]): void => {
    now.places = places;
    renderer.setScenes(places.map(({ scene }) => scene));
  };
  return {
    shown: () => now.places,
    show,
    arrive: (place, isSliding) => show([...now.places.filter(({ area }) => isSliding && area !== place.area).slice(-1), place]),
    replace: (before, place) => { now.places = now.places.map((known) => (known === before ? place : known)); },
  };
};

export { createPlaceShelf };
