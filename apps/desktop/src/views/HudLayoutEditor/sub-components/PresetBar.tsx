/* @layer renderer-components @kind component */
import trashIcon from '@iconify-icons/lucide/trash-2';
import { Box, Button, Icon, IconButton, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { hudPackIdOfLayout } from '@rotp/packs';
import type { HudLayout } from '@rotp/hud';
import type { PresetBarProps } from './PresetBar.type';
import { useT } from '@drizztdourden08/brock-react';

const PresetBar = (props: PresetBarProps) => {
  const t = useT();
  const { layouts, draft, busy, onOpen, onRename, onDelete } = props;

  const metaOf = (layout: HudLayout): string => {
    if (hudPackIdOfLayout(layout.id) !== null) return t('hud-editor:titlebar.state.imported');
    return layout.builtIn ? t('hud-editor:preset-bar.meta.built-in') : t('hud-editor:preset-bar.meta.custom');
  };

  return (
    <Box className="hud-editor-presets">
      <Text className="hud-editor__label">{t('hud-editor:preset-bar.text.start-from')}</Text>
      <ListItemList label={t('hud-editor:preset-bar.label.layouts')}>
        {layouts.map((layout) => (
          <ListItemRow
            key={layout.id}
            name={layoutLabel(layout, t)}
            meta={metaOf(layout)}
            selected={layout.id === draft.id}
            onClick={busy ? undefined : () => onOpen(layout)}
            actionVisibility="always"
            action={layout.builtIn ? undefined : (
              <Box className="hud-editor-presets__actions">
                <Button variant="ghost" size="xs" disabled={busy} onClick={() => onRename(layout)}>{t('hud-editor:titlebar.rename')}</Button>
                <IconButton
                  variant="ghost" size="xs" tone="danger" disabled={busy}
                  label={t('hud-editor:shelf.delete', { name: layout.name })}
                  tooltip={t('hud-editor:shelf.delete', { name: layout.name })}
                  onClick={() => onDelete(layout)}
                >
                  <Icon icon={trashIcon} size={14} aria-hidden />
                </IconButton>
              </Box>
            )}
          />
        ))}
      </ListItemList>

      {draft.builtIn && (
        <Text className="hud-editor__hint">
          {t('hud-editor:preset-bar.text.this-is-a-shipped-layout')}
        </Text>
      )}
    </Box>
  );
};

export { PresetBar };
