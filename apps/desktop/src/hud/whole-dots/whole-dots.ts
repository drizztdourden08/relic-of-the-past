/* @layer renderer-hud @kind logic */
import { dotsOf } from './dots-of';

const wholeDots = (px: number): number => dotsOf(px) / window.devicePixelRatio;

export { wholeDots };
