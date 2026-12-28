/* @layer renderer-hooks @kind logic */
import { useCallback, useState } from 'react';
import type { StudioDialog, StudioEntry, StudioPack } from '../SpriteStudio.type';

const useStudioView = (packs: readonly StudioPack[], entries: readonly StudioEntry[]) => {
  const [packId, setPackId] = useState<string | null>(null);
  const [entryId, setEntryId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [dialog, setDialog] = useState<StudioDialog>(null);
  const [previewed, setPreviewed] = useState<StudioPack | null>(null);
  const pack = packs.find((candidate) => candidate.id === packId) ?? packs[0];
  const entry = entries.find((candidate) => candidate.id === entryId) ?? entries[0];

  return {
    pack,
    entry,
    editing: editing && pack?.origin === 'mine' && Boolean(entry?.target),
    dialog,
    previewed,
    selectPack: setPackId,
    selectEntry: setEntryId,
    openEditor: useCallback(() => setEditing(true), []),
    closeEditor: useCallback(() => setEditing(false), []),
    openDialog: setDialog,
    closeDialog: useCallback(() => setDialog(null), []),
    openPreview: setPreviewed,
    closePreview: useCallback(() => setPreviewed(null), []),
  };
};

export { useStudioView };
