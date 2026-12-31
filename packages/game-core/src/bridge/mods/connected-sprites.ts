/* @layer packages @kind logic */
import type { EmscriptenModule } from '../../types';

const connectedSprites = new WeakMap<EmscriptenModule, readonly number[]>();

export { connectedSprites };
