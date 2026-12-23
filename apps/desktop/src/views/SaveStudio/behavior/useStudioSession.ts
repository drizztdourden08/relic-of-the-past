/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { STUDIO_SETTLE, STUDIO_WARN } from '../SaveStudio.wiring';
import { draftSource } from './draft-source';
import { useLeaveGuard } from './useLeaveGuard';
import { useSaveCommit } from './useSaveCommit';
import { useSaveDraft } from './useSaveDraft';
import type { StudioSessionParams } from './studio-tab.type';

/**
 * The editing session of the selected slot: its draft, the save that writes it, and the question asked
 * before pending changes are left behind.
 */
const useStudioSession = ({ images, selected, locked, saveFile, onSelect }: StudioSessionParams) => {
  const source = useMemo(() => draftSource(images, selected), [images, selected]);
  const session = useSaveDraft({ source, settle: STUDIO_SETTLE, warn: STUDIO_WARN, readOnly: locked });
  const { save } = useSaveCommit({ target: selected, draft: session.draft, saveFile });
  const { select } = useLeaveGuard({ selected, dirty: session.dirty, save, onSelect });
  const saveNow = useCallback(() => { void save(); }, [save]);

  return { session, select, save: saveNow };
};

export { useStudioSession };
