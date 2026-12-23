/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { STUDIO_SETTLE, STUDIO_WARN } from '../SaveStudio.wiring';
import { draftSource } from './draft-source';
import { liveDraftSource } from './live-draft-source';
import { useLiveApply } from './useLiveApply';
import { useLiveFile } from './useLiveFile';
import { useSaveCommit } from './useSaveCommit';
import { useSaveDraft } from './useSaveDraft';
import { useSlotLeave } from './useSlotLeave';
import type { StudioSessionParams } from './studio-tab.type';

/**
 * The editing session of the selected slot: its draft, the save that writes it, and the question asked
 * before pending changes are left behind. While a game runs, the file it plays is edited from the block
 * the game holds in memory and goes back through the live apply; the profile's other files stay read only.
 */
const useStudioSession = ({ images, selected, locked, saveFile, onMove }: StudioSessionParams) => {
  const file = useLiveFile({ selected, locked });
  const inPlay = file.block !== null;
  const source = useMemo(() => liveDraftSource(file) ?? draftSource(images, selected), [file, images, selected]);
  const session = useSaveDraft({ source, settle: STUDIO_SETTLE, warn: STUDIO_WARN, readOnly: locked && !inPlay });
  const { save } = useSaveCommit({ target: selected, draft: session.draft, saveFile });
  const live = useLiveApply({ draft: session.draft, live: file });
  const { guard, move } = useSlotLeave({ selected, dirty: session.dirty, save: inPlay ? undefined : save, onMove });
  const saveNow = useCallback(() => { void save(); }, [save]);

  return { session, guard, move, save: saveNow, live };
};

export { useStudioSession };
