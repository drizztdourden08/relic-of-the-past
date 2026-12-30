/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import { GIFT_ID, GIFT_WIDTH, SPRITE } from './water-life.constants';

const isFloatingGift = ({ kind, id, left, right }: CoreCast): boolean => kind === SPRITE && id === GIFT_ID && right - left < GIFT_WIDTH;

export { isFloatingGift };
