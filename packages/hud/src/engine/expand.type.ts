/* @layer shared-hud @kind types */
import type { HudControls } from '../types/hud-controls';
import type { HudWordsReader } from '../menu/menu-data.type';
import type { HudNode } from '../types/hud-node';
import type { MeasureMenu, Scope } from './engine.type';

interface Budget { remaining: number }

interface RepeatedIds { ids: ReadonlySet<string>; suffix: string }

interface MenuPass {
  menu: MeasureMenu;
  texts: Readonly<Record<string, string>>;
  level: number;
  suffix: string;
  repeats: readonly RepeatedIds[];
  words?: HudWordsReader;
}

interface ExpandState { scope: Scope; budget: Budget; insideRepeat: boolean; pass: MenuPass | null; controls?: HudControls }

interface MenuState extends ExpandState { pass: MenuPass }

interface ExpandStep { node: HudNode; state: ExpandState }

export type { Budget, ExpandState, ExpandStep, MenuPass, MenuState };
