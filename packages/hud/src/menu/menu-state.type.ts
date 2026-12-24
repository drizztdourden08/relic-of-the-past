/* @layer shared-hud @kind types */
import type { HudListName } from '../types/hud-interact';

interface HudMenuTarget { list: HudListName; entry: string }

interface HudPicked extends HudMenuTarget { home: string | null }

interface HudMenuState {
  open: boolean;
  path: readonly string[];
  focus: Readonly<Record<string, string>>;
  visited: Readonly<Record<string, string>>;
  picked: HudPicked | null;
  sorts: Partial<Record<HudListName, string>>;
}

interface HudQuickState { open: boolean; entry: string | null; list?: HudListName | null }

export type { HudMenuState, HudMenuTarget, HudQuickState };
