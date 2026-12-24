/* @layer renderer-components @kind logic */
import { outerAddress } from '@rotp/hud';
import { namesElement } from './names-element';
import type { HudInputValue, HudPart, HudPartInput } from '@rotp/hud';

const standardAt = (
  { node }: HudPart, { kind, default: standard }: HudPartInput, useId: string,
): HudInputValue | undefined => {
  if (kind !== 'element' || !namesElement(node, standard)) return standard;
  return outerAddress(standard, node.id, useId);
};

export { standardAt };
