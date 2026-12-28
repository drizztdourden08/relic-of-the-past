/* @layer renderer-components @kind component */
import { Box, Button, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu, ListItemList } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { PAGES_PATH, screenRowsOf, useScreenMenus } from '@app/hud-layout-editing/layout-screens';
import { useSayWords } from '@app/hud-layout-editing/words-text';
import { ScreenRowItem } from './ScreenRowItem';
import type { ScreensPanelProps } from './ScreensPanel.type';

const ScreensPanel = (props: ScreensPanelProps) => {
  const t = useT();
  const say = useSayWords();
  const { editor } = props;
  const { layout, root, draft } = editor;
  const { groupsFor, addGroups, insertPage, insertPanel } = useScreenMenus({ layout, apply: draft.apply, open: root.open });

  return (
    <Box className="hud-screens">
      <Text className="hud-editor__hint">{t('hud-editor:screens.intro')}</Text>
      <ListItemList label={t('hud-editor:root.aria')}>
        {screenRowsOf({ layout, t, say }).map((row) => (
          <ScreenRowItem
            key={row.key}
            row={row}
            isOpen={row.key === root.picked}
            groups={groupsFor(row)}
            onOpen={() => root.open(row.key)}
          />
        ))}
      </ListItemList>
      <Box className="hud-screens__tools">
        {layout.menu && (
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={<Icon name="plus" size={14} aria-hidden />}
              onClick={() => insertPage(PAGES_PATH)}
            >{t('hud-editor:screens.add-page')}</Button>
            <Button
              variant="secondary"
              size="sm"
              icon={<Icon name="plus" size={14} aria-hidden />}
              onClick={insertPanel}
            >{t('hud-editor:screens.add-panel')}</Button>
          </>
        )}
        {addGroups.length > 0 && (
          <DropdownMenu
            trigger={{ label: t('hud-editor:screens.add'), icon: 'plus' }}
            variant="secondary"
            size="sm"
            groups={addGroups}
          />
        )}
      </Box>
    </Box>
  );
};

export { ScreensPanel };
