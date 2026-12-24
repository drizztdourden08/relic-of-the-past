/* @layer renderer-components @kind logic */
import { starterInput } from './starter-input';
import type { HudInputKind, HudInputValue, HudPart } from '@rotp/hud';

const starterStandard = (kind: HudInputKind, { node }: HudPart): HudInputValue =>
  (kind === 'element' ? node.id : starterInput(kind));

export { starterStandard };
