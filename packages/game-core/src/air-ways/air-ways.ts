/* @layer bridge-wasm @kind logic */
import { windNow } from '../wind-now';
import { createAirWays } from './create-air-ways';

const airWays = createAirWays(() => windNow.now());

export { airWays };
