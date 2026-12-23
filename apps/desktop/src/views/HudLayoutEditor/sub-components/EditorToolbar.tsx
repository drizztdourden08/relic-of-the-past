/* @layer renderer-components @kind component */
import { Box, Icon, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { ToolbarMenu } from './ToolbarMenu';
import { InsertMenus } from './InsertMenus';
import { TOOLBAR_ICONS, buildToolbarGroups, presetItems, subtreePresetItems, useToolbarMenu } from '@app/hud-layout-editing/toolbar-menus';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import type { EditorToolbarProps } from './EditorToolbar.type';
import { useT, useText } from '@drizztdourden08/brock-react';

const MENU_GROUPS: readonly string[] = ['menu', 'parts'];
const NO_PARTS = {};

const EditorToolbar = (props: EditorToolbarProps) => {
  const t = useT();
  const text = useText();
  const {
    insert, layouts, draftId, onStartFrom, slotNumbers, glyphPacks, targetLabel, parts = NO_PARTS,
  } = props;
  const { bar, openKey, close, toggle } = useToolbarMenu();
  const snapping = useHudEditorViewStore((s) => s.snappingEnabled);
  const toggleSnapping = useHudEditorViewStore((s) => s.toggleSnapping);
  const deps = { insert, t, parts };
  const groups = buildToolbarGroups(deps);
  const groupItems = (key: string) => groups.find((group) => group.key === key)?.items ?? [];
  const menuGroups = groups.filter(({ key, items }) => MENU_GROUPS.includes(key) && items.length > 0);

  return (
    <Box ref={bar} className="hud-toolbar" role="toolbar" aria-label={t('hud-editor:editor-toolbar.aria.insert')}>
      <ToolbarMenu icon={TOOLBAR_ICONS.container} label={t('hud-editor:editor-toolbar.label.container')} items={groupItems('container')}
        open={openKey === 'container'} onToggle={() => toggle('container')} onClose={close} />

      <Box className="hud-toolbar__sep" />

      <InsertMenus
        insert={insert}
        slotNumbers={slotNumbers}
        glyphPacks={glyphPacks}
        openKey={openKey}
        onToggle={toggle}
        onClose={close}
      />
      <ToolbarMenu icon={TOOLBAR_ICONS.spacer} label={t('hud-editor:editor-toolbar.label.spacer')} items={groupItems('spacer')}
        open={openKey === 'spacer'} onToggle={() => toggle('spacer')} onClose={close} />

      <Box className="hud-toolbar__sep" />

      <ToolbarMenu icon={TOOLBAR_ICONS.dynamics} label={t('hud-editor:editor-toolbar.label.dynamics')} items={groupItems('dynamics')}
        open={openKey === 'dynamics'} onToggle={() => toggle('dynamics')} onClose={close} />
      {menuGroups.map(({ key, icon, label, items }) => (
        <ToolbarMenu
          key={key} icon={icon} label={label} items={items}
          open={openKey === key} onToggle={() => toggle(key)} onClose={close}
        />
      ))}

      <Box className="hud-toolbar__sep" />

      <ToolbarMenu
        icon={TOOLBAR_ICONS.preset} label={t('hud-editor:editor-toolbar.label.preset')}
        items={[...subtreePresetItems(deps, text), { separator: true }, ...presetItems(layouts, draftId, onStartFrom, t)]}
        open={openKey === 'preset'} onToggle={() => toggle('preset')} onClose={close}
      />

      <Box className="hud-toolbar__sep" />

      <Pressable
        className={`hud-toolbar__button${snapping ? ' is-open' : ''}`}
        aria-pressed={snapping}
        title={t('hud-editor:editor-toolbar.title.snap-resize-to-the-8px')}
        onClick={toggleSnapping}
      >
        <Icon className="hud-toolbar__icon" icon={TOOLBAR_ICONS.snapping} size={16} aria-hidden />
        <Text className="hud-toolbar__label">{t('hud-editor:editor-toolbar.label.snapping')}</Text>
      </Pressable>

      <Text className="hud-toolbar__target" title={t('hud-editor:editor-toolbar.title.where-the-next-insert-lands')}>
        {t('hud-editor:editor-toolbar.text.into', { target: targetLabel })}
      </Text>
    </Box>
  );
};

export { EditorToolbar };
