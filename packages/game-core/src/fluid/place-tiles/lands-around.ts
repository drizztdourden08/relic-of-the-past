/* @layer bridge-wasm @kind logic */
import { hasTiles } from './has-tiles';
import { landsToCome } from './lands-to-come';
import { placeSources } from './place-sources';
import { LANDING_TURN } from './place-tiles.constants';

const landingEarly = (lands: readonly number[]): readonly number[] => [...lands.slice(0, LANDING_TURN), ...lands.slice(-1), ...lands.slice(LANDING_TURN)];

const landsAround = (by: number): readonly number[] => {
  const beside = placeSources.around(by), ahead = landsToCome();
  return ahead.length === 0 ? beside : [...new Set([...beside, ...landingEarly(ahead)])].filter(hasTiles);
};

export { landsAround };
