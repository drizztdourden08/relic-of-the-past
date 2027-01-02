/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { LIFTED_ID, SPRITE_KIND } from './carried-plants.constants';

const isLifted = ({ kind, id, left, right }: CoreCast): boolean => kind === SPRITE_KIND && id === LIFTED_ID && right >= left;

export { isLifted };
