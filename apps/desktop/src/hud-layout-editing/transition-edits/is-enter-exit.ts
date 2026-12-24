/* @layer renderer-components @kind logic */
import type { HudEnterExitTransition } from '@rotp/hud';

const isEnterExit = (value: unknown): value is HudEnterExitTransition =>
  typeof value === 'object' && value !== null && 'properties' in value && Array.isArray(value.properties);

export { isEnterExit };
