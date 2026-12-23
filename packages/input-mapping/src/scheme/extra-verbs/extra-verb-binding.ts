/* @layer shared-input @kind logic */
import { extraVerbHolder } from './extra-verb-holder';
import { wantedExtraVerb } from './wanted-extra-verb';
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';
import type { ExtraVerbUse } from './extra-verbs.type';

const extraVerbBinding = (verb: ExtraVerb, use: ExtraVerbUse): InputBinding | null => {
  const wanted = wantedExtraVerb(verb, use.bindings.core);
  if (wanted.type === 'none') return null;
  return extraVerbHolder(verb, use) ? null : wanted;
};

export { extraVerbBinding };
