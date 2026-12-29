/* @layer renderer-components @kind hook */
import { useMemo, useState } from 'react';
import { usePlatform, useT } from '@drizztdourden08/brock-react';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { hideSaveNames } from './hide-save-names';
import type { DialogState, UseHomeTabSavesParams } from './home-tab.type';
import { useAutoSaveActions } from './useAutoSaveActions';
import { useHomeTabLists } from './useHomeTabLists';
import { useHomeTabSramImport } from './useHomeTabSramImport';
import { useNormalSaveActions } from './useNormalSaveActions';
import { useQuickSaveActions } from './useQuickSaveActions';

const useHomeTabSaves = (params: UseHomeTabSavesParams) => {
  const { profileId, isGameRunning, onStartGame } = params;
  const { filePicker } = usePlatform();
  const t = useT();
  const streaming = useStreamerMode();
  const [dialog, setDialog] = useState<DialogState>({ type: null });
  const base = { profileId, isGameRunning, onStartGame };

  const { loadQuickSlots, loadNormalSaves, loadAutoSaves, ...lists } = useHomeTabLists(profileId);
  const quick = useQuickSaveActions({ ...base, loadQuickSlots });
  const normal = useNormalSaveActions({ ...base, loadNormalSaves });
  const auto = useAutoSaveActions({ ...base, loadAutoSaves });
  const sramImport = useHomeTabSramImport({ profileId, filePicker, dialog, setDialog });
  const normalSaves = useMemo(
    () => (streaming ? hideSaveNames(lists.normalSaves, t) : lists.normalSaves), [streaming, lists.normalSaves, t],
  );
  const heroSave = normalSaves[0] ?? null;

  return {
    ...lists,
    ...quick,
    ...normal,
    ...auto,
    ...sramImport,
    normalSaves,
    dialog,
    setDialog,
    heroSave,
  };
};

export { useHomeTabSaves };
