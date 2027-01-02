/* @layer bridge-wasm @kind constants */
import type { HubStep } from './ground-blades.type';

const HUB_SIDE = 16;
const HUB_PART = { none: 0, outline: 1, spine: 2, body: 3, face: 4, edge: 5 } as const;
const HUB_WAYS = 16;
const SPINE = { face: 2, core: 3, root: 4, aside: 1.5, body: 6 } as const;
const HUB_PICTURES: readonly HubStep[] = [{ straight: 7.5, slanted: 7.5 }, { straight: 6.5, slanted: 7.5 }, { straight: 7.5, slanted: 7.5 }, { straight: 7.5, slanted: 6.5 }];
const HUB_STEPS = HUB_PICTURES.length;
const HUB_MIDDLE = (HUB_SIDE - 1) / 2;
const HUB_RIM_PX = 2;
const HUB_BOX = HUB_SIDE + HUB_RIM_PX * 2;

export { HUB_BOX, HUB_MIDDLE, HUB_PART, HUB_PICTURES, HUB_RIM_PX, HUB_SIDE, HUB_STEPS, HUB_WAYS, SPINE };
