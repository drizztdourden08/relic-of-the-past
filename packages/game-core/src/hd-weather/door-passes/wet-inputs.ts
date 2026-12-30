/* @layer bridge-wasm @kind logic */
import { weatherNow } from '../weather-now';
import { wetInputsOf } from '../weather-renderer';
import type { WetInputs } from '../weather-renderer';

const wetInputs = (time: number): WetInputs & { floats: { u_story: number } } => {
  const state = weatherNow.at(time), { floats, ...wet } = wetInputsOf(state);
  return { ...wet, floats: { ...floats, u_story: state.dark } };
};

export { wetInputs };
