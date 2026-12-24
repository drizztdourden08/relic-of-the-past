/* @layer renderer-components @kind logic */
import { nodeIds, withParts } from '@rotp/hud';
import type { HudContainer, HudLayout } from '@rotp/hud';

const resolvedIdsOf = ({ id, name, builtIn, parts }: HudLayout, screen: HudContainer): readonly string[] =>
  nodeIds(withParts({ id, name, builtIn, parts, screen }).screen);

export { resolvedIdsOf };
