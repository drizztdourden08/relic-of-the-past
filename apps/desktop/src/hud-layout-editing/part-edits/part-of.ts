/* @layer renderer-components @kind logic */
import { isHudNode } from '../node-edits';
import type { HudLayout, HudPart } from '@rotp/hud';

const partOf = (parts: HudLayout['parts'], name: string): HudPart | null => {
  const part = parts && Object.hasOwn(parts, name) ? parts[name] : undefined;
  return part && isHudNode(part.node) ? part : null;
};

export { partOf };
