/* @layer shared-hud @kind logic */
import type { HudQuickState } from '../menu-state.type';
import type { QuickEntry } from './quick.type';

const quickStateAt = (at: QuickEntry | null | undefined, open: boolean): HudQuickState => (
  { open, entry: at?.entry.id ?? null, list: at?.list ?? null }
);

export { quickStateAt };
