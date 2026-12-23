/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { SaveWarning } from '@rotp/game-core';
import { FILE_TAB_ID, STUDIO_TABS } from '../SaveStudio.wiring';
import { tabOfField } from './tab-of-field';

const warningsOf = (tabId: string, warnings: readonly SaveWarning[]): number => warnings
  .filter(({ fieldId }) => fieldId !== null && tabOfField(STUDIO_TABS, fieldId) === tabId)
  .length;

/** The studio's tabs: which one shows, the field a jump points at, and the warning count each one carries. */
const useStudioTabs = (warnings: readonly SaveWarning[], hasDraft: boolean) => {
  const text = useText();
  const [picked, setPicked] = useState(FILE_TAB_ID);
  const [focus, setFocus] = useState<string | null>(null);

  const tabs = useMemo(() => [...STUDIO_TABS].sort((a, b) => a.order - b.order).map((tab) => ({
    id: tab.id,
    label: text(tab.label),
    badge: warningsOf(tab.id, warnings),
    badgeTone: 'warn' as const,
    disabled: tab.Component !== null && !hasDraft,
  })), [text, warnings, hasDraft]);

  const open = useCallback((tabId: string) => {
    setFocus(null);
    setPicked(tabId);
  }, []);

  const goTo = useCallback((fieldId: string) => {
    const tabId = tabOfField(STUDIO_TABS, fieldId);
    if (tabId === null) return;
    setFocus(fieldId);
    setPicked(tabId);
  }, []);

  const tabOf = useCallback((fieldId: string) => {
    const tab = STUDIO_TABS.find(({ id }) => id === tabOfField(STUDIO_TABS, fieldId));
    return tab === undefined ? null : { id: tab.id, label: text(tab.label) };
  }, [text]);

  const activeTab = hasDraft ? picked : FILE_TAB_ID;
  const active = STUDIO_TABS.find((tab) => tab.id === activeTab) ?? null;

  return { tabs, activeTab, Body: active?.Component ?? null, focus, open, goTo, tabOf };
};

export { useStudioTabs };
