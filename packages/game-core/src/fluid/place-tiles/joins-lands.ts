/* @layer bridge-wasm @kind logic */
import { shownLands } from '../shown-lands';
import { isFlying } from './is-flying';
import { landingNow } from './landing-now';
import { PLAYED_OUTSIDE } from './place-tiles.constants';

const joinsLands = (mainModule: number, isShown: boolean): boolean => shownLands().length > 0 || isFlying() || landingNow.area >= 0 || (isShown && !PLAYED_OUTSIDE.has(mainModule));

export { joinsLands };
