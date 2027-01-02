/* @layer shared-hud @kind types */
import type { HudListName, HudMenuPress, HudPress } from '../types/hud-interact';
import type { HudMenuState, HudQuickState } from './menu-state.type';

type HudMenuEvent =
  | { kind: 'press'; on: HudMenuPress; slot?: number }
  | { kind: 'point'; at: string }
  | { kind: 'page'; to: string }
  | { kind: 'act'; press: HudPress }
  | { kind: 'closed' };

type HudQuickEvent =
  | { kind: 'press'; on: HudMenuPress }
  | { kind: 'point'; entry: string; list?: HudListName }
  | { kind: 'release' }
  | { kind: 'closed' };

type HudEntryEffect = 'pick' | 'use' | 'refused';

type HudPlainEffect = 'save' | 'save-quit' | 'close';

type HudMapEffect =
  | { do: 'step-floor' | 'step-zoom'; by: 1 | -1 }
  | { do: 'show-floor'; floor: string };

type HudWorldEffect =
  | { do: 'set-pin' | 'other-world' | 'fly' | 'landing-order' }
  | { do: 'step-landing'; by: 1 | -1; way: HudMenuPress };

type HudFilesEffect =
  | { do: 'file-line'; line: number }
  | { do: 'letter'; row: number; column: number }
  | { do: 'name-key'; key: string };

type HudMenuEffect =
  | HudMapEffect
  | HudFilesEffect
  | HudWorldEffect
  | { do: 'assign'; list: HudListName; entry: string; slot: number; clear: number[] }
  | { do: 'unassign'; list: HudListName; entry: string; slot: number }
  | { do: 'wear'; list: HudListName; entry: string; on: boolean }
  | { do: HudEntryEffect; list: HudListName; entry: string }
  | { do: 'options'; to?: string }
  | { do: HudPlainEffect };

interface HudMenuStep { state: HudMenuState; effect: HudMenuEffect | null }

interface HudQuickStep { state: HudQuickState; effect: HudMenuEffect | null }

interface HudPressMatch { press: HudPress; level: number }

export type {
  HudEntryEffect, HudFilesEffect, HudMapEffect, HudMenuEffect, HudMenuEvent, HudMenuStep, HudPlainEffect, HudWorldEffect, HudPressMatch, HudQuickEvent, HudQuickStep,
};
