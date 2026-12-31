/* @layer bridge-wasm @kind logic */
import type { LightFrame } from './renderer.type';

const irisShare = ({ dim }: Pick<LightFrame, 'dim'>): number => (dim?.isIris ? 1 : 0);

export { irisShare };
