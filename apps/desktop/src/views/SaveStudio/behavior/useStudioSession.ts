/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { STUDIO_SETTLE, STUDIO_WARN } from './studio-wiring.constants';
import { draftSource } from './draft-source';
import { liveDraftSource } from './live-draft-source';
import { useLiveApply } from './useLiveApply';
import { useLiveFile } from './useLiveFile';
import { useSaveCommit } from './useSaveCommit';
import { useSaveDraft } from './useSaveDraft';
import { useSlotLeave } from './useSlotLeave';
import type { StudioSessionParams } from './studio-tab.type';

const useStudioSession = ({ images, selected, locked, saveFile, onMove }: StudioSessionParams) => {
  const file = useLiveFile({ selected, locked });
  const inPlay = file.block !== null;
  const source = useMemo(() => liveDraftSource(file) ?? draftSource(images, selected), [file, images, selected]);
  const session = useSaveDraft({ source, settle: STUDIO_SETTLE, warn: STUDIO_WARN, readOnly: locked && !inPlay });
  const { save } = useSaveCommit({ target: selected, draft: session.draft, saveFile });
  const live = useLiveApply({ target: selected, draft: session.draft, live: file });
  const { guard, move } = useSlotLeave({ selected, dirty: session.dirty, save: inPlay ? undefined : save, onMove });
  const saveNow = useCallback(() => { void save(); }, [save]);

  return { session, guard, move, save: saveNow, live };
};

export { useStudioSession };
