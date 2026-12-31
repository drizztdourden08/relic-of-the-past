/* @layer bridge-wasm @kind logic */
import { NINTH_LANDING } from './world-map-facts.constants';
import type { WorldMapFacts } from './world-map-facts.type';

const withNinthLanding = (facts: WorldMapFacts): WorldMapFacts => ({
  ...facts,
  birdPlaces: [...facts.birdPlaces, { x: NINTH_LANDING.x, y: NINTH_LANDING.y }],
  landings: { ...facts.landings, light: [...facts.landings.light, NINTH_LANDING.number] },
});

export { withNinthLanding };
