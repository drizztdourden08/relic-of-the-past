/* @layer bridge-wasm @kind logic */
import { BIRD_PLACES } from './world-map-facts.constants';
import type { OutdoorPlace } from './world-map-facts.type';

const landingPlace = (landing: number, side: OutdoorPlace['side']): number => landing - 1 + (side === 'dark' ? BIRD_PLACES : 0);

export { landingPlace };
