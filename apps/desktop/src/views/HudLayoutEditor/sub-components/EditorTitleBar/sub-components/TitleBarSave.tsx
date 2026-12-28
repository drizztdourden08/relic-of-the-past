/* @layer renderer-components @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { TitleBarSaveProps } from './TitleBarSave.type';

const TitleBarSave = (props: TitleBarSaveProps) => {
  const t = useT();
  const { builtIn, dirty, busy, invalid, onSave, onSaveAs } = props;
  const blocked = busy || invalid;

  return (
    <Box className="hud-titlebar__group">
      <Button variant="secondary" size="sm" disabled={blocked} onClick={onSaveAs}>{t('hud-editor:preset-bar.text.save-as')}</Button>
      <Button variant="primary" size="sm" disabled={blocked || (!dirty && !builtIn)} onClick={onSave}>
        {builtIn ? t('hud-editor:preset-bar.text.save-a-copy') : t('hud-editor:preset-bar.text.save')}
      </Button>
    </Box>
  );
};

export { TitleBarSave };
