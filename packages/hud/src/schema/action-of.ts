/* @layer shared-hud @kind logic */
import { HUD_ACTIONS } from './schema.constants';
import type { HudActionEntry } from './schema.type';

const actionOf = (name: unknown): HudActionEntry | undefined => HUD_ACTIONS.find((action) => action.do === name);

export { actionOf };
