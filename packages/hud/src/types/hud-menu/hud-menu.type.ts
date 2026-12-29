/* @layer shared-types @kind types */
import type { HudList, HudMenuPress, HudPress, HudWords } from '../hud-interact';
import type { HudEnterExitTransition } from '../hud-motion';
import type { HudContainer } from '../hud-node';
import type { Paint, Value } from '../hud-value';

interface HudPage {
  id: string;
  title: HudWords;
  icon?: string;
  when?: string;
  tab?: boolean;
  root?: HudContainer;
  pages?: HudPage[];
  presses?: HudPress[];
}

interface HudMenuVeil { paint?: Paint; blur?: Value; opacity?: Value }

type HudPanelSide = 'up' | 'down' | 'left' | 'right';

interface HudPanel {
  id: string;
  root: HudContainer;
  when?: string;
  focus?: boolean;
  at?: HudPanelSide;
  outside?: string;
  gap?: Value;
  enter?: HudEnterExitTransition;
  exit?: HudEnterExitTransition;
  presses?: HudPress[];
}

interface HudMenuChoice { id: string; values: number[] }

interface HudMenu {
  shell: HudContainer;
  pages: HudPage[];
  panels?: HudPanel[];
  choices?: HudMenuChoice[];
  start?: string;
  remember?: boolean;
  roleButtons?: boolean;
  mapPresses?: HudPress[];
  presses: HudPress[];
  veil?: HudMenuVeil;
  playHud?: 'keep' | 'hide' | string[];
  hideLink?: boolean;
  enter?: HudEnterExitTransition;
  exit?: HudEnterExitTransition;
}

interface HudQuickMenu {
  list: HudList | HudList[];
  root: HudContainer;
  onRelease: 'use' | 'pick' | 'nothing';
  game: 'stop' | 'slow' | 'run';
  slowStep?: Value;
  cancel?: HudMenuPress;
  repeatDelay?: Value;
  repeatEvery?: Value;
  veil?: HudMenuVeil;
  playHud?: 'keep' | 'hide' | string[];
}

export type { HudMenu, HudMenuChoice, HudMenuVeil, HudPage, HudPanel, HudPanelSide, HudQuickMenu };
