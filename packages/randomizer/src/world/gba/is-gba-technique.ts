/* @layer shared-game @kind logic */
import { GBA_TECHNIQUES } from './gba.constants';
import type { GbaTechnique } from './gba.type';

const isGbaTechnique = (value: string): value is GbaTechnique => (GBA_TECHNIQUES as readonly string[]).includes(value);

export { isGbaTechnique };
