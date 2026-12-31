/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';

const brightness = (color: number): number => (color & CHANNEL_MASK) * 0.3 + ((color >> 5) & CHANNEL_MASK) * 0.59 + ((color >> 10) & CHANNEL_MASK) * 0.11;

export { brightness };
