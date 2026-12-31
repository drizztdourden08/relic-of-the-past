/* @layer renderer-hud @kind logic */
import { resolvePress } from '@rotp/hud';
import type { HudMenuEvent, HudMenuPress, HudMenuState, HudMenuView } from '@rotp/hud';

const eventOfPress = (on: HudMenuPress, state: HudMenuState, view: HudMenuView): HudMenuEvent => {
  const own = on === 'pause' ? resolvePress(on, state, view)?.press : undefined;
  return own ? { kind: 'act', press: own } : { kind: 'press', on };
};

export { eventOfPress };
