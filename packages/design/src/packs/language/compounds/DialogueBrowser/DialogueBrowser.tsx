/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Box, Tabs } from '@drizztdourden08/tessera/primitives';
import { useSetNames } from '../../behavior/useSetNames';
import { useSetVariables } from '../../behavior/useSetVariables';
import { DialogueList } from './sub-components/DialogueList';
import { NamesPane } from './sub-components/NamesPane';
import type { TabItem } from '@drizztdourden08/tessera/primitives';
import type { BrowserTab, DialogueBrowserProps } from './DialogueBrowser.type';
import './DialogueBrowser.css';

const DialogueBrowser = (props: DialogueBrowserProps) => {
  const { set, font, words, className } = props;
  const [tab, setTab] = useState<BrowserTab>('dialogue');
  const vars = useSetVariables(set);
  const names = useSetNames(set);

  const tabs = useMemo<TabItem[]>(() => [
    { id: 'dialogue', label: words.dialogueTab, badge: set.dialogue.length },
    { id: 'names', label: words.namesTab, badge: names.index.size },
  ], [set.dialogue.length, names.index.size, words]);

  return (
    <Box className={`dialogue-browser${className ? ` ${className}` : ''}`}>
      <Tabs tabs={tabs} activeTab={tab} onTabChange={(id) => setTab(id as BrowserTab)} />
      {tab === 'dialogue' ? <DialogueList set={set} font={font} vars={vars} words={words} /> : null}
      {tab === 'names' ? <NamesPane dialogue={set.dialogue} names={names} words={words} /> : null}
    </Box>
  );
};

export { DialogueBrowser };
