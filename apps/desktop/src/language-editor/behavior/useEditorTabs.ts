/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { TabItem } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { EditorTabsParams } from './editor-tabs.type';

const useEditorTabs = (params: EditorTabsParams): TabItem[] => {
  const { dialogueCount, nameCount, issueCount, groups } = params;
  const t = useT();

  const textSlotCount = useMemo(
    () => groups.reduce((sum, group) => sum + group.slots.length, 0),
    [groups],
  );

  return useMemo<TabItem[]>(() => [
    { id: 'dialogue', label: t('language-editor:tabs.dialogue'), badge: dialogueCount },
    { id: 'names', label: t('language-editor:tabs.names'), badge: nameCount },
    { id: 'text', label: t('language-editor:tabs.text'), badge: textSlotCount },
    { id: 'issues', label: t('language-editor:tabs.issues'), badge: issueCount },
  ], [t, dialogueCount, nameCount, textSlotCount, issueCount]);
};

export { useEditorTabs };
