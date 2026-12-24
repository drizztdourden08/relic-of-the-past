/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { slotOfValue } from '../../../behavior/slot-of-value';
import type { ProfileSlots, SlotRef } from '../../../SaveStudio.type';
import type { DuplicateTarget } from '../SlotDialogs.type';
import { duplicateChoice } from './duplicate-choice';

const useDuplicateTarget = (source: SlotRef, groups: readonly ProfileSlots[]): DuplicateTarget => {
  const t = useT();
  const writable = useMemo(() => groups.filter(({ locked }) => !locked), [groups]);
  const [profileId, setProfileId] = useState<string | null>(() => duplicateChoice.startProfileOf(writable, source));
  const [picked, setPicked] = useState<string | null>(null);

  const group = writable.find(({ profile }) => profile.id === profileId) ?? null;
  const targets = useMemo(() => duplicateChoice.targetsOf(group, source), [group, source]);
  const chosen = duplicateChoice.chosenOf(targets, picked);
  const target = group === null || chosen === null ? null : { profileId: group.profile.id, slot: chosen.slot };

  const profileOptions = useMemo(() => writable.map(({ profile }) => ({ value: profile.id, label: profile.name })), [writable]);
  const slotOptions = useMemo(() => targets.map(({ slot, name, status }) => ({
    value: String(slot),
    label: status === 'empty'
      ? t('save-studio:slot.option-empty', { file: slot + 1 })
      : t('save-studio:slot.option', { file: slot + 1, name: name ?? t('save-studio:status.damaged') }),
  })), [targets, t]);

  const pickProfile = useCallback((id: string) => {
    setProfileId(id);
    setPicked(null);
  }, []);
  const pickSlot = useCallback((value: string) => setPicked(slotOfValue(value) === null ? null : value), []);

  return { group, target, chosen, profileOptions, slotOptions, pickProfile, pickSlot };
};

export { useDuplicateTarget };
