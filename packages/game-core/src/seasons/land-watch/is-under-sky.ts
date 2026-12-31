/* @layer bridge-wasm @kind logic */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import { ENTRY_BYTES } from './land-watch.constants';

const isUnderSky = ({ core: { room, isFresh, area, mask }, colors }: { core: CoreLightFrame; colors: CoreColors }): boolean =>
  !room && isFresh && area !== NO_AREA && colors.entries.length === mask.width * mask.height * ENTRY_BYTES;

export { isUnderSky };
