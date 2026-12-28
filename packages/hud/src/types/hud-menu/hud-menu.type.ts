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
  root?: HudContainer;
  pages?: HudPage[];
  presses?: HudPress[];
}

interface HudMenuVeil { paint?: Paint; blur?: Value; opacity?: Value }

interface HudMenu {
  shell: HudContainer;
  pages: HudPage[];
  start?: string;
  remember?: boolean;
  roleButtons?: boolean;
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

export type { HudMenu, HudMenuVeil, HudPage, HudQuickMenu };
