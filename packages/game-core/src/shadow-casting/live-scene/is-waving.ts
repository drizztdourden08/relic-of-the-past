/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { WAVING_STEPS } from './live-scene.constants';

const isWaving = ({ submodule }: Pick<CoreLightFrame, 'submodule'>): boolean => WAVING_STEPS.has(submodule);

export { isWaving };
