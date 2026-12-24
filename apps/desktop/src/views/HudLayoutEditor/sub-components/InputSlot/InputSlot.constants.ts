/* @layer renderer-components @kind constants */
import type { HudInputKind } from '@rotp/hud';

const SLOT_KINDS = {
  color: ['color'],
  extent: ['value'],
  picture: ['picture'],
  setting: ['setting'],
  text: ['text'],
  textOrValue: ['text', 'value'],
} as const satisfies Record<string, readonly HudInputKind[]>;

export { SLOT_KINDS };
