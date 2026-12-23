/* @layer renderer-lib @kind constants */
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '@rotp/input-mapping';
import type { QuickStep } from './quick-menu.type';

const QUICK_STEPS: readonly QuickStep[] = ['up', 'down', 'left', 'right'];

const PICK_VERBS: Record<QuickStep, ExtraVerb> = {
  up: 'quickUp', down: 'quickDown', left: 'quickLeft', right: 'quickRight',
};

const UNBOUND: InputBinding = { type: 'none' };

export { PICK_VERBS, QUICK_STEPS, UNBOUND };
