/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { Select, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { VirtualList } from '@drizztdourden08/tessera/composites';
import { ENGLISH_WORDS } from './NamesPackViewer.constants';
import type { NamesPackViewerProps, RenameRow } from './NamesPackViewer.type';
import { renameGroups } from './rename-groups';
import { NameRow } from './sub-components/NameRow';

const keyOf = (row: RenameRow): string => row.key;

const NamesPackViewer = ({ pack, words = ENGLISH_WORDS }: NamesPackViewerProps) => {
  const groups = useMemo(() => renameGroups(pack), [pack]);
  const [chosen, setChosen] = useState<string | null>(null);
  const shown = groups.find(({ language }) => language.key === chosen) ?? groups[0];
  const options = groups.map(({ language, rows }) => ({ value: language.key, label: `${language.label} (${rows.length})` }));
  const renderItem = useCallback((row: RenameRow) => <NameRow row={row} words={words} />, [words]);

  if (!shown) return <Text tone="muted">{words.empty}</Text>;
  return (
    <Stack gap="sm">
      {options.length > 1
        ? <Select value={shown.language.key} options={options} aria-label={words.language} onChange={setChosen} />
        : <Text variant="caption" tone="muted">{options[0]?.label}</Text>}
      <VirtualList key={shown.language.key} items={shown.rows} getKey={keyOf} label={words.list} scrollParent="auto"
        renderItem={renderItem} />
    </Stack>
  );
};

export { NamesPackViewer };
