/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { NO_AREA, SEEN_MODULES } from './live-scene.constants';

const isSeen = ({ area, mainModule }: CoreLightFrame): boolean => area !== NO_AREA && SEEN_MODULES.has(mainModule);

export { isSeen };
