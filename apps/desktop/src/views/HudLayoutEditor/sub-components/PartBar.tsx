/* @layer renderer-components @kind component */
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import { Box, Button, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { partUses } from '@app/hud-layout-editing/part-edits';
import type { PartPanelProps } from './PartBar.type';

const PartBar = (props: PartPanelProps) => {
  const t = useT();
  const { editor, opened } = props;
  const { layout, partTools, partView: { back, backTo } } = editor;
  const { name } = opened;

  return (
    <Box className="hud-part-bar" role="status">
      <Icon icon={puzzleIcon} size={16} aria-hidden />
      <Box className="hud-part-bar__text">
        <Text className="hud-part-bar__name">{t('hud-editor:root.part', { name })}</Text>
        <Text className="hud-editor__hint">
          {t('hud-editor:parts.used', { count: partUses(layout, name).length })}
        </Text>
      </Box>
      <Button size="sm" variant="ghost" onClick={() => partTools.askRename(name)}>
        {t('hud-editor:parts.rename')}
      </Button>
      <Button size="sm" variant="secondary" icon={<Icon name="arrow-left" size={14} aria-hidden />} onClick={back}>
        {backTo === null ? t('hud-editor:parts.back') : t('hud-editor:parts.back-to', { name: backTo })}
      </Button>
    </Box>
  );
};

export { PartBar };
