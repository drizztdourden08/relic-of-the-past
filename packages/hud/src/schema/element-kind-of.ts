/* @layer shared-hud @kind logic */
import { HUD_ELEMENT_KINDS } from './schema.constants';
import type { HudElementKind, HudElementType } from './schema.type';

const elementKindOf = (type: HudElementType): HudElementKind | undefined =>
  HUD_ELEMENT_KINDS.find((kind) => kind.type === type);

export { elementKindOf };
