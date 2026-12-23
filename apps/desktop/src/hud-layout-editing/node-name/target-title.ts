/* @layer renderer-components @kind logic */
import { selectedNodeOf } from '../node-edits';
import { nodeTitle } from './node-title';
import type { ModernSlot } from '@rotp/game-data';
import type { HudLayout } from '@rotp/hud';
import type { Translate } from '../translate.type';

const targetTitle = (doc: HudLayout, targetId: string | null, t: Translate, slots: readonly ModernSlot[]): string => {
  if (targetId === doc.screen.id) return t('hud-editor:editor.target.screen');
  const node = selectedNodeOf(doc, targetId);
  return node ? nodeTitle(node, t, slots) : t('hud-editor:editor.target.nothing');
};

export { targetTitle };
