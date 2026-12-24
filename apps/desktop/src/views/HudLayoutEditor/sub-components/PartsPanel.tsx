/* @layer renderer-components @kind component */
import ellipsisIcon from '@iconify-icons/lucide/ellipsis';
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import { Box, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu, ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { partRowGroups, partRowsOf } from '@app/hud-layout-editing/part-tools';
import type { ScreensPanelProps } from './ScreensPanel.type';

const PartsPanel = (props: ScreensPanelProps) => {
  const t = useT();
  const { editor } = props;
  const { layout, partTools, partView: { open, opened } } = editor;
  const rows = partRowsOf(layout, opened?.name ?? null);

  return (
    <Box className="hud-screens">
      <Text className="hud-editor__hint">
        {rows.length > 0 ? t('hud-editor:parts.intro') : t('hud-editor:parts.empty')}
      </Text>
      <ListItemList label={t('hud-editor:panel.parts')}>
        {rows.map((row) => (
          <ListItemRow
            key={row.name}
            flat
            icon={<Icon icon={puzzleIcon} size={16} aria-hidden />}
            name={row.name}
            meta={t('hud-editor:parts.used', { count: row.uses })}
            selected={row.name === opened?.name}
            onClick={() => open(row.name)}
            actionVisibility="always"
            action={(
              <DropdownMenu
                trigger={{
                  label: t('hud-editor:screens.more', { name: row.name }), icon: ellipsisIcon, iconOnly: true,
                }}
                variant="ghost"
                size="xs"
                align="end"
                groups={partRowGroups(row, { ...partTools, open }, t)}
              />
            )}
          />
        ))}
      </ListItemList>
    </Box>
  );
};

export { PartsPanel };
