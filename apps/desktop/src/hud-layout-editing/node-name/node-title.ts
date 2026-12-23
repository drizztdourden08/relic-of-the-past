/* @layer renderer-components @kind logic */
import { authoredName } from './authored-name';
import { builtInNodeName } from './built-in-node-name';
import { kindTitle } from './kind-title';
import type { ModernSlot } from '@rotp/game-data';
import type { HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';

const nodeTitle = (node: HudNode, t: Translate, slots: readonly ModernSlot[] = []): string =>
  builtInNodeName(node.id, t) ?? authoredName(node, t) ?? kindTitle(node, t, slots);

export { nodeTitle };
