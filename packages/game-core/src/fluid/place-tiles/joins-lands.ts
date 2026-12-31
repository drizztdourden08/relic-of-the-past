/* @layer bridge-wasm @kind logic */
import { shownLands } from '../shown-lands';
import { isFlying } from './is-flying';

const PLAYED_OUTSIDE: ReadonlySet<number> = new Set([0x09, 0x0b]);

const joinsLands = (mainModule: number, isShown: boolean): boolean => shownLands().length > 0 || isFlying() || (isShown && !PLAYED_OUTSIDE.has(mainModule));

export { joinsLands };
