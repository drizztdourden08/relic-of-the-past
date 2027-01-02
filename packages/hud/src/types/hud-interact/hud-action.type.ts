/* @layer shared-types @kind types */
import type { Value } from '../hud-value';
import type { HudWords } from './hud-words.type';

type HudMenuPress =
  | 'confirm' | 'cancel' | 'pause' | 'map' | 'slot-any' | 'up' | 'down' | 'left' | 'right'
  | 'face-top' | 'face-left' | 'shoulder-left' | 'shoulder-right' | 'trigger-left' | 'trigger-right' | 'stick-right'
  | 'look-up' | 'look-down' | 'look-left' | 'look-right';

type HudNameKey = 'shift' | 'numbers' | 'erase' | 'space' | 'left' | 'right' | 'end' | 'back';

type HudAction =
  | { do: 'page'; to: string }
  | { do: 'step-page'; by: 1 | -1; level?: number; wrap?: boolean }
  | { do: 'focus'; to: string }
  | { do: 'pick' }
  | { do: 'carry' }
  | { do: 'place' }
  | { do: 'assign'; slot?: Value; toggle?: boolean }
  | { do: 'unassign' }
  | { do: 'stop-assigning' }
  | { do: 'wear' }
  | { do: 'use' }
  | { do: 'step-sort'; list: string }
  | { do: 'step-choice'; choice: string; to?: Value }
  | { do: 'open-panel'; panel: string }
  | { do: 'toggle-panel'; panel: string }
  | { do: 'close-panel'; panel?: string }
  | { do: 'step-panel'; by: 1 | -1 }
  | { do: 'choose' }
  | { do: 'turn'; by: 1 | -1 }
  | { do: 'show-map' }
  | { do: 'step-floor'; by: 1 | -1 }
  | { do: 'show-floor' }
  | { do: 'step-zoom'; by: 1 | -1 }
  | { do: 'set-pin' }
  | { do: 'other-world' }
  | { do: 'step-landing'; by: 1 | -1 }
  | { do: 'landing-order' }
  | { do: 'fly' }
  | { do: 'file-line'; line: Value }
  | { do: 'letter' }
  | { do: 'name-key'; key?: HudNameKey }
  | { do: 'save'; close?: boolean }
  | { do: 'save-quit' }
  | { do: 'options'; to?: string }
  | { do: 'close' };

interface HudPress {
  on: HudMenuPress;
  act: HudAction;
  when?: string;
  yields?: boolean;
  keeps?: boolean;
  hint?: HudWords;
}

export type { HudAction, HudMenuPress, HudNameKey, HudPress };
