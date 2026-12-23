/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { STUDIO_SETTLE, STUDIO_WARN } from '../SaveStudio.wiring';
import { draftSource } from './draft-source';
import { useSaveCommit } from './useSaveCommit';
import { useSaveDraft } from './useSaveDraft';
import { useSlotLeave } from './useSlotLeave';
import type { StudioSessionParams } from './studio-tab.type';

/**
 * The editing session of the selected slot: its draft, the save that writes it, and the question asked
 * before pending changes are left behind.
 */
const useStudioSession = ({ images, selected, locked, saveFile, onMove }: StudioSessionParams) => {
  const source = useMemo(() => draftSource(images, selected), [images, selected]);
  const session = useSaveDraft({ source, settle: STUDIO_SETTLE, warn: STUDIO_WARN, readOnly: locked });
  const { save } = useSaveCommit({ target: selected, draft: session.draft, saveFile });
  const { guard, move } = useSlotLeave({ selected, dirty: session.dirty, save, onMove });
  const saveNow = useCallback(() => { void save(); }, [save]);

  return { session, guard, move, save: saveNow };
};

export { useStudioSession };
