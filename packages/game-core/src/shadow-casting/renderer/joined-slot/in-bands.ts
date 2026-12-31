/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../joined-land';
import { BAND_PX } from './joined-slot.constants';

const inBands = (part: Rect): readonly Rect[] => Array.from({ length: Math.ceil((part.bottom - part.top) / BAND_PX) }, (_, at) => ({ ...part, top: part.top + at * BAND_PX, bottom: Math.min(part.bottom, part.top + (at + 1) * BAND_PX) }));

export { inBands };
