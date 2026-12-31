/* @layer bridge-wasm @kind logic */
import type { SnowLand } from '../snow-land';
import { FIELD_CHANNELS } from './snow-field.constants';
import type { CoverField } from './snow-field.type';

const openField = ({ width, height }: SnowLand): CoverField => ({ width, height, data: new Float32Array(width * height * FIELD_CHANNELS), dirty: null });

export { openField };
