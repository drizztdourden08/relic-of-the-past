/* @layer renderer-components @kind constants */
import type { HudEnterExitTransition } from '@rotp/hud';

const SLIDE: HudEnterExitTransition = { properties: ['position', 'opacity'], duration: 220, easing: 'ease-out', from: 'left' };

export { SLIDE };
