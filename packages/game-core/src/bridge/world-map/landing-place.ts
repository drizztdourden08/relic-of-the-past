/* @layer bridge-wasm @kind logic */
import { BIRD_PLACES, NINTH_LANDING } from './world-map-facts.constants';
import type { OutdoorPlace } from './world-map-facts.type';

const landingPlace = (landing: number, side: OutdoorPlace['side']): number =>
  (landing === NINTH_LANDING.number ? NINTH_LANDING.hostPlace : landing - 1 + (side === 'dark' ? BIRD_PLACES : 0));

export { landingPlace };
