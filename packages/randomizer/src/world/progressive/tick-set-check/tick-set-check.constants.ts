/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RequiredRung } from '../progressive.type';

const REQUIRED_RUNGS: readonly RequiredRung[] = [
  { family: 'bow', from: 1, reason: msg('randomizer-world:progressive.required.bow') },
  { family: 'glove', from: 1, reason: msg('randomizer-world:progressive.required.glove') },
];

export { REQUIRED_RUNGS };
