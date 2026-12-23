/* @layer renderer-components @kind logic */
import type { VerbDef } from '@drizztdourden08/brock-input/renderer';
import { extraVerbHolder, slotName } from '@rotp/input-mapping';
import type { ControlHolder } from '@rotp/input-mapping';
import { functionBindings } from '@app/input/function-bindings';
import { EXTRA_VERBS } from './extra-verbs.constants';
import type { NotedVerbDefsArgs } from './noted-verb-defs.type';

const holderName = (holder: ControlHolder, { functions, nameOf }: NotedVerbDefsArgs): string => {
  if (holder.kind === 'slot') return slotName(holder.index);
  if (holder.kind === 'verb') return nameOf(holder);
  return nameOf({ kind: 'function', action: functions[holder.index].action });
};

const notedVerbDefs = (args: NotedVerbDefsArgs): readonly VerbDef[] => {
  const { defs, bindings, scheme, functions, t } = args;
  if (!bindings) return defs;
  const use = { bindings, scheme, others: functionBindings(functions) };
  return defs.map((def) => {
    const verb = EXTRA_VERBS.find((id) => id === def.id);
    const holder = verb ? extraVerbHolder(verb, use) : null;
    if (!holder) return def;
    return { ...def, label: t('profiles:controls.verbs.taken', { label: def.label, name: holderName(holder, args) }) };
  });
};

export { notedVerbDefs };
