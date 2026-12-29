/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { DEFAULT_LAYOUT } from '@rotp/hud';
import { useHudLayouts } from '@app/hooks/useHudLayouts';
import { AbsentAssignments } from './AbsentAssignments';
import type { InputProfile } from '@drizztdourden08/brock-input';
import { clashName } from './clash-name';
import { clearClash } from './clear-clash';
import { findAbsentAssignments } from './find-absent-assignments';
import { findSlotClashes } from './find-slot-clashes';
import { footerSlots } from './footer-slots';
import { profileLayoutId } from './profile-layout-id';
import { SchemeLayoutRow } from './SchemeLayoutRow';
import { SlotClashes } from './SlotClashes';
import type { SlotsFooterProps } from './slots-footer.type';
import './SlotsFooter.css';

const SlotsFooter = ({ context, assignments, functions, onChange }: SlotsFooterProps) => {
  const { profile, updateProfile } = context;
  const t = useT();
  const text = useText();
  const layouts = useHudLayouts();
  const { verbs, slots, hasSlotSource } = useMemo(() => footerSlots(context, t), [context, t]);
  const absent = useMemo(() => findAbsentAssignments(assignments, slots), [assignments, slots]);
  const clashes = useMemo(() => findSlotClashes(slots, verbs, functions), [slots, verbs, functions]);
  const nameOf = useMemo(() => clashName(t, text), [t, text]);
  const handleClear = useMemo(() => clearClash({ context, slots, functions, onChange }), [context, slots, functions, onChange]);
  const layoutId = (profile && profileLayoutId(profile)) ?? DEFAULT_LAYOUT.id;

  const handleLayoutChange = useCallback((next: string) => {
    if (!profile) return;
    const updated: InputProfile = { ...profile, verbs, extension: { ...profile.extension, layoutId: next }, modifiedAt: Date.now() };
    updateProfile(updated);
  }, [profile, verbs, updateProfile]);

  return (
    <>
      <SlotClashes clashes={clashes} nameOf={nameOf} onClear={handleClear} />
      <AbsentAssignments entries={absent} />
      <SchemeLayoutRow value={layoutId} layouts={layouts} disabled={!hasSlotSource} onChange={handleLayoutChange} />
    </>
  );
};

export { SlotsFooter };
