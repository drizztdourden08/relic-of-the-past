/* @layer shared-input @kind logic */
import { KEYBOARD_EXTRA_VERBS, PAD_EXTRA_VERBS } from './extra-verbs.constants';
import type { CoreBindings, InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';

const wantedExtraVerb = (verb: ExtraVerb, core: CoreBindings): InputBinding =>
  core[verb] ?? (core.confirm.type === 'keyboard' ? KEYBOARD_EXTRA_VERBS : PAD_EXTRA_VERBS)[verb];

export { wantedExtraVerb };
