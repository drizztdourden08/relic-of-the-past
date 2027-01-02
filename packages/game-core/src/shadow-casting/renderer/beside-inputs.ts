/* @layer bridge-wasm @kind logic */
import { NO_CIRCLE } from './renderer.constants';
import type { LightFrame } from './renderer.type';

const besideInputs = ({ goesOn, circle }: Pick<LightFrame, 'goesOn' | 'circle'>): { isDrawn: number; circle: readonly number[] } => ({ isDrawn: goesOn || circle ? 1 : 0, circle: circle ?? NO_CIRCLE });

export { besideInputs };
