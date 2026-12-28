/* @layer shared-hud @kind types */
import type { PlacedNode } from '../engine/engine.type';
import type { HudList, HudMenuPress, HudWords } from '../types/hud-interact';
import type { HudLayout } from '../types/hud-layout';
import type { HudMenu, HudQuickMenu } from '../types/hud-menu';
import type { HudNode } from '../types/hud-node';
import type { HudMenuData, HudMenuEntry, HudMenuScope, HudWordsReader } from './menu-data.type';
import type { HudMenuEvent, HudMenuStep, HudPressMatch, HudQuickEvent, HudQuickStep } from './menu-event.type';
import type { HudMenuState, HudQuickState } from './menu-state.type';
import type {
  HudMenuFrame, HudMenuLayoutInput, HudMenuSource, HudMenuView, HudQuickSource,
} from './menu-view.type';

type OpenMenu = (menu: HudMenu, data: HudMenuData, last?: HudMenuState | null) => HudMenuState;

type LayoutMenu = (menu: HudMenu, state: HudMenuState, input: HudMenuLayoutInput) => HudMenuFrame;

type ShowPanel = (menu: HudMenu, id: string, input: HudMenuLayoutInput) => HudMenuState;

type ReduceMenu =(state: HudMenuState, event: HudMenuEvent, view: HudMenuView) => HudMenuStep;

type MenuEntries = (list: HudList, state: HudMenuState, source: HudMenuSource) => HudMenuEntry[];

type MenuScope = (state: HudMenuState, source: HudMenuSource) => HudMenuScope;

type ResolvePress = (on: HudMenuPress, state: HudMenuState, source: HudMenuSource) => HudPressMatch | null;

type MenuHints = (state: HudMenuState, source: HudMenuSource) => HudMenuEntry[];

type OpenQuick = (source: HudQuickSource, last?: HudQuickState | null) => HudQuickState;

type LayoutQuick = (quick: HudQuickMenu, state: HudQuickState, input: HudMenuLayoutInput) => PlacedNode[];

type ReduceQuick = (state: HudQuickState, event: HudQuickEvent, source: HudQuickSource) => HudQuickStep;

type ResolveStates = <N extends HudNode>(node: N, numbers: Readonly<Record<string, number>>) => N;

type FillWords = (words: HudWords, scope: HudMenuScope, reader?: HudWordsReader) => string;

type WithPalette = (layout: HudLayout) => HudLayout;

export type {
  FillWords, LayoutMenu, LayoutQuick, MenuEntries, MenuHints, MenuScope, OpenMenu, OpenQuick, ReduceMenu, ReduceQuick,
  ResolvePress, ResolveStates, ShowPanel, WithPalette,
};
