/* @layer renderer-components @kind logic */
import { isFrameId } from './is-frame-id';
import { partTreeOf } from './part-tree-of';
import type { HudContainer, HudNode } from '@rotp/hud';

const rootValueOf = (edited: HudContainer): HudNode => (isFrameId(edited.id) ? partTreeOf(edited) : edited);

export { rootValueOf };
