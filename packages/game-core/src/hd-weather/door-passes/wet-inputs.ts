/* @layer bridge-wasm @kind logic */
import { puddles } from '../puddles';
import type { PuddleInputs } from '../puddles';
import { weatherNow } from '../weather-now';

const wetInputs = (time: number): PuddleInputs & { floats: { u_wet: number } } => {
  const state = weatherNow.at(time);
  return { ...puddles.of(state), floats: { u_wet: state.rain } };
};

export { wetInputs };
