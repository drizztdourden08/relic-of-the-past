/* @layer shared-hud @kind logic */
import { HUD_PARTS } from './schema.constants';
import type { HudPart, HudPartType } from './schema.type';

const partOf = (type: HudPartType): HudPart | undefined => HUD_PARTS.find((part) => part.type === type);

export { partOf };
