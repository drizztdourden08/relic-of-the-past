/* @layer bridge-wasm @kind logic */
import type { LightFrame } from './renderer.type';

const swayShare = ({ flame }: Pick<LightFrame, 'flame'>): number => (flame.amount > 0 ? 1 : 0);

export { swayShare };
