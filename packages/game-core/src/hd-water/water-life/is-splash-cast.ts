/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import { CARRIED_ID, SPLASH_ID, SPRITE, THROWN } from './water-life.constants';

const isSplashCast = ({ kind, id }: CoreCast, isBlue: boolean): boolean =>
  (kind === THROWN && id === SPLASH_ID) || (kind === SPRITE && id === CARRIED_ID && isBlue);

export { isSplashCast };
