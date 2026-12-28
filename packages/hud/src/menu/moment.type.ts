/* @layer shared-hud @kind types */
import type { HudMenuPress, HudListName, HudPress } from '../types/hud-interact';
import type { HudMenu, HudPage, HudPanel } from '../types/hud-menu';
import type { HudNode } from '../types/hud-node';
import type { HudMenuData, HudMenuEntry, HudMenuScope, HudWordsReader } from './menu-data.type';
import type { HudMenuState, HudOpenPanel } from './menu-state.type';
import type { HudMenuView } from './menu-view.type';

interface MenuGround {
  menu: HudMenu;
  state: HudMenuState;
  data: HudMenuData;
  words?: HudWordsReader;
  chain: readonly HudPage[];
  panel: HudPanel | null;
  opened: HudOpenPanel | null;
  numbers: Readonly<Record<string, number>>;
}

type GroundInput = Pick<MenuGround, 'data' | 'menu' | 'state' | 'words'> & { panel?: string | null };

interface LocatedNode {
  address: string | null;
  node: HudNode;
  level: number;
  list: HudListName | null;
  entry: HudMenuEntry | null;
  numbers: Readonly<Record<string, number>>;
}

interface MenuMoment extends MenuGround { located: LocatedNode | null; scope: HudMenuScope }

interface PressCandidate { press: HudPress; level: number; scope: HudMenuScope }

interface PressStep { moment: MenuMoment; view: HudMenuView; on: HudMenuPress; slot: number }

export type { GroundInput, LocatedNode, MenuGround, MenuMoment, PressCandidate, PressStep };
