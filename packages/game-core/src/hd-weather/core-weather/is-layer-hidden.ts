/* @layer bridge-wasm @kind logic */
import { readCoreWeather } from './read-core-weather';

const isLayerHidden = (): boolean => (readCoreWeather()?.hidden.size ?? 0) > 0;

export { isLayerHidden };
