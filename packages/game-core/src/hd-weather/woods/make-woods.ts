/* @layer bridge-wasm @kind logic */
import { groundInSteps } from './ground-in-steps';
import { rimmedStanding } from './rimmed-standing';
import { standingInSteps } from './standing-in-steps';
import type { InSteps, WoodsMade, WoodsOrder } from './woods.type';

const whole = <T>(next: InSteps<T>): T => {
  let found = next();
  while (!found) found = next();
  return found;
};

const makeWoods = ({ area, tiles, own, beside = [], isJoined = false }: WoodsOrder): WoodsMade => {
  if (own) return { look: null, standing: whole(rimmedStanding(own, beside)) };
  if (!tiles) return { look: null, standing: null };
  return isJoined ? { look: whole(groundInSteps(tiles, area)), standing: null } : { look: null, standing: whole(standingInSteps(tiles, area)) };
};

export { makeWoods };
