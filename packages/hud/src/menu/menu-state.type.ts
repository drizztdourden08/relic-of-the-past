/* @layer shared-hud @kind types */
import type { HudListName } from '../types/hud-interact';

interface HudMenuTarget { list: HudListName; entry: string }

interface HudPicked extends HudMenuTarget { home: string | null; moving?: boolean }

interface HudArrangement {
  sorts: Partial<Record<HudListName, string>>;
  orders: Partial<Record<HudListName, readonly string[]>>;
  choices: Partial<Record<string, number>>;
}

interface HudOpenPanel { id: string; on: HudMenuTarget | null; at: string | null }

interface HudMenuState extends HudArrangement {
  open: boolean;
  path: readonly string[];
  focus: Readonly<Record<string, string>>;
  visited: Readonly<Record<string, string>>;
  picked: HudPicked | null;
  panels: readonly HudOpenPanel[];
  panel: string | null;
  pageStep?: 1 | -1;
  turned?: number;
}

interface HudQuickState { open: boolean; entry: string | null; list?: HudListName | null }

export type { HudArrangement, HudMenuState, HudMenuTarget, HudOpenPanel, HudQuickState };
