/* @layer renderer-widgets @kind logic */
import type { ButtonIcon, InputBinding } from '@rotp/game-data';
import { ANY_DEVICE, extraVerbBinding } from '@rotp/input-mapping';
import { mappingIcon } from '@app/input/mapping-icon';
import { assignmentLabel } from '@app/views/ProfileHub/sub-components/controls-settings/assignment-label';
import { coreVerbDefs, coreVerbGroups } from '@app/views/ProfileHub/sub-components/controls-settings/core-verbs.constants';
import { KEYBOARD_KEY } from '@app/input-display';
import type { ControlSectionData, LiveControl, SlotSectionArgs } from '../ControlsWidget.type';
import { schemeIconSource } from '@app/input/scheme-icon-source';

const boundOnly = ({ binding }: LiveControl): boolean => binding.type !== 'none';

const modernSections = (args: SlotSectionArgs): ControlSectionData[] => {
  const { mapping, bindings, t } = args;
  const { profile, devices, assignments, others, extraVerbs } = mapping;
  const source = schemeIconSource(profile);
  const names = new Map(coreVerbDefs(t).map(({ id, label }) => [id, label]));

  const control = (id: string, label: string, binding: InputBinding, icon: ButtonIcon | null = null): LiveControl => ({
    id,
    action: id,
    label,
    binding,
    icon: mappingIcon(source, binding, devices) ?? icon,
    device: binding.type === 'keyboard' ? KEYBOARD_KEY : ANY_DEVICE,
  });

  const bindingOf = (verb: string): InputBinding => {
    const extra = extraVerbs.find((name) => name === verb);
    const bound = extra
      ? extraVerbBinding(extra, { bindings, scheme: { assignments }, others })
      : bindings.core[verb as keyof typeof bindings.core];
    return bound ?? { type: 'none' };
  };

  const slotLabel = (index: number): string => {
    const assignment = assignments[index];
    return !assignment || assignment.kind === 'none'
      ? t('widgets:controls.slot', { index })
      : t('widgets:controls.slot.use', { index, use: assignmentLabel(assignment, t) });
  };

  const groups = coreVerbGroups(t, extraVerbs).map(({ id, title, verbs }) => ({
    id,
    title,
    controls: verbs.map((verb) => control(verb, names.get(verb) ?? verb, bindingOf(verb))),
  }));
  const slots = {
    id: 'slots',
    title: t('profiles:controls.labels.slots-title'),
    controls: bindings.slots.map(({ index, binding, icon }) => control(`slot:${index}`, slotLabel(index), binding, icon)),
  };
  return [...groups, slots]
    .map((section) => ({ ...section, controls: section.controls.filter(boundOnly) }))
    .filter(({ controls }) => controls.length > 0);
};

export { modernSections };
