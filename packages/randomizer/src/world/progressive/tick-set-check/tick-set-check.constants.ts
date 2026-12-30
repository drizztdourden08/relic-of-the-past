/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { isFluteAsked } from './is-flute-asked';
import type { RequiredRung } from '../progressive.type';

const REQUIRED_RUNGS: readonly RequiredRung[] = [
  { family: 'bow', from: 1, reason: msg('randomizer-world:progressive.required.bow') },
  { family: 'glove', from: 1, reason: msg('randomizer-world:progressive.required.glove') },
  { family: 'ocarina', from: 0, reason: msg('randomizer-world:progressive.required.ocarina'), asked: isFluteAsked },
];

export { REQUIRED_RUNGS };
