/* @layer bridge-wasm @kind logic */
import { shownLands } from '../shown-lands';
import { isFlying } from './is-flying';
import { PLAYED_OUTSIDE } from './place-tiles.constants';

const joinsLands = (mainModule: number, isShown: boolean): boolean => shownLands().length > 0 || isFlying() || (isShown && !PLAYED_OUTSIDE.has(mainModule));

export { joinsLands };
