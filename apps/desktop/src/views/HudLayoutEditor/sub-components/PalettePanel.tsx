/* @layer renderer-components @kind component */
import { Box, Button, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { addColor, removeColor, renameColor, setColor } from '@app/hud-layout-editing/palette';
import { PaletteRow } from './PaletteRow';
import type { ScreensPanelProps } from './ScreensPanel.type';

const PalettePanel = (props: ScreensPanelProps) => {
  const t = useT();
  const { editor } = props;
  const { layout, draft } = editor;
  const palette = layout.palette ?? {};
  const names = Object.keys(palette);

  return (
    <Box className="hud-palette">
      <Text className="hud-editor__hint">{t('hud-editor:palette.intro')}</Text>
      {names.map((name) => (
        <PaletteRow
          key={name}
          name={name}
          color={palette[name] ?? ''}
          taken={names}
          onChange={(color) => draft.apply(setColor(name, color))}
          onRename={(next) => draft.apply(renameColor(name, next))}
          onRemove={() => draft.apply(removeColor(name))}
        />
      ))}
      <Button
        variant="secondary"
        size="sm"
        icon={<Icon name="plus" size={14} aria-hidden />}
        onClick={() => draft.apply(addColor)}
      >{t('hud-editor:palette.add')}</Button>
    </Box>
  );
};

export { PalettePanel };
