/* @layer bridge-wasm @kind logic */
import { isNearRound, pulsesOf } from '../storm';
import type { WeatherState } from '../weather-now';
import { THUNDER } from './rain-sound.constants';

const thunderLevel = ({ shower: { bolt }, place }: WeatherState): number => {
  if (!bolt || place === 'elsewhere' || pulsesOf(bolt.round, false).length === 0) return 0;
  const isNear = isNearRound(bolt.round), late = bolt.since - (isNear ? THUNDER.nearAfterMs : THUNDER.farAfterMs);
  if (late < 0 || late > THUNDER.windowMs) return 0;
  return (isNear ? THUNDER.near : THUNDER.far) * (place === 'open' ? 1 : THUNDER.inside);
};

export { thunderLevel };
