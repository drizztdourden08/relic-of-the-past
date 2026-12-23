/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { FAMILY_LABELS, ROW_SHAPE } from './NamesPackViewer.constants';
import type { NamesPackViewerProps } from './NamesPackViewer.type';
import { renameGroups } from './rename-groups';

const NamesPackViewer = ({ pack }: NamesPackViewerProps) => {
  const groups = useMemo(() => renameGroups(pack), [pack]);

  if (groups.length === 0) return <Text tone="muted">This names pack holds no names.</Text>;
  return (
    <Stack gap="md">
      {groups.map(({ family, rows }) => (
        <ListItemList key={family} heading={FAMILY_LABELS[family]} count={rows.length} shape={ROW_SHAPE}>
          {rows.map(({ key, label, value, original }) => (
            <ListItemRow
              key={key}
              name={value}
              meta={original === null ? `${label}, a new name` : `${label}, was ${original}`}
              columns={[{ primary: <Text variant="caption" mono tone="muted">{key}</Text>, align: 'end' }]}
            />
          ))}
        </ListItemList>
      ))}
    </Stack>
  );
};

export { NamesPackViewer };
