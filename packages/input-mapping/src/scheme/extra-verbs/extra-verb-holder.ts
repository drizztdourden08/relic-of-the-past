/* @layer shared-input @kind logic */
import { CORE_VERBS, EXTRA_VERBS } from '../default-modern-bindings/default-modern-bindings.constants';
import { sameControl } from '../same-control';
import { slotsBefore } from './slots-before';
import { wantedExtraVerb } from './wanted-extra-verb';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';
import type { ControlHolder, ExtraVerbUse, HeldControl } from './extra-verbs.type';

const controlsBefore = (verb: ExtraVerb, use: ExtraVerbUse): HeldControl[] => {
  const { core } = use.bindings;
  const extrasBefore = EXTRA_VERBS.slice(0, EXTRA_VERBS.indexOf(verb));
  return [
    ...CORE_VERBS.map((id): HeldControl => ({ holder: { kind: 'verb', id }, binding: core[id] })),
    ...extrasBefore.map((id): HeldControl => ({ holder: { kind: 'verb', id }, binding: wantedExtraVerb(id, core) })),
    ...slotsBefore(verb, use).map(({ index, binding }): HeldControl => ({ holder: { kind: 'slot', index }, binding })),
    ...use.others.map((binding, index): HeldControl => ({ holder: { kind: 'other', index }, binding })),
  ];
};

const extraVerbHolder = (verb: ExtraVerb, use: ExtraVerbUse): ControlHolder | null => {
  const wanted = wantedExtraVerb(verb, use.bindings.core);
  return controlsBefore(verb, use).find(({ binding }) => sameControl(binding, wanted))?.holder ?? null;
};

export { extraVerbHolder };
