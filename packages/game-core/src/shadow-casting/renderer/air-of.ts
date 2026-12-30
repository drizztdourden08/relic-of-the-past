/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { ShadowMood } from '../../shadow-casting-types';
import { NO_AIR } from './renderer.constants';

const airOf = ({ air }: ShadowMood): ShadowMood['air'] => ({
  ...(lightSwitches.airLight ? air : NO_AIR), clouds: lightSwitches.cloudShades ? air.clouds : 0,
});

export { airOf };
