/* @layer renderer-components @kind component */
import { Box, Button, Icon, IconButton, Text } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { issueLine } from '@rotp/hud';
import { creditText } from '@app/hud/hud-copy/credit-text';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { layoutStateText } from '@app/hud-layout-editing/layout-state-text';
import { TITLE_BAR_ICONS, TITLE_BAR_ICON_SIZE } from './EditorTitleBar.constants';
import './EditorTitleBar.css';
import type { EditorTitleBarProps } from './EditorTitleBar.type';

const EditorTitleBar = (props: EditorTitleBarProps) => {
  const t = useT();
  const text = useText();
  const { layout, dirty, busy, errors, canUndo, canRedo, onBack, onUndo, onRedo, onRename, onSave, onSaveAs, children } = props;
  const lines = errors.map((issue) => issueLine(issue, text));
  const invalid = lines.length > 0;

  return (
    <Box className="hud-titlebar">
      <IconButton variant="ghost" label={t('hud-editor:titlebar.back')} tooltip={t('hud-editor:titlebar.back')} onClick={onBack}>
        <Icon icon={TITLE_BAR_ICONS.back} size={TITLE_BAR_ICON_SIZE} aria-hidden />
      </IconButton>

      <Box className="hud-titlebar__name">
        <Text className="hud-titlebar__title">{layoutLabel(layout, t)}</Text>
        <Text className="hud-titlebar__state" data-dirty={dirty}>
          {dirty ? t('hud-editor:titlebar.state.unsaved') : layoutStateText(layout, t)}
        </Text>
        {layout.credit && <Text className="hud-titlebar__credit">{text(creditText(layout.credit))}</Text>}
      </Box>
      {!layout.builtIn && (
        <Button variant="ghost" size="xs" disabled={busy} onClick={onRename}>{t('hud-editor:titlebar.rename')}</Button>
      )}
      {invalid && (
        <Text className="hud-titlebar__issues" title={lines.join('\n')}>
          {t('hud-editor:preset-bar.issues', { count: lines.length, first: lines[0] ?? '' })}
        </Text>
      )}

      <Box className="hud-titlebar__spacer" />
      {children}

      <Box className="hud-titlebar__group">
        <IconButton variant="ghost" disabled={!canUndo} label={t('hud-editor:titlebar.undo')} tooltip={t('hud-editor:titlebar.undo.tip')} onClick={onUndo}>
          <Icon icon={TITLE_BAR_ICONS.undo} size={TITLE_BAR_ICON_SIZE} aria-hidden />
        </IconButton>
        <IconButton variant="ghost" disabled={!canRedo} label={t('hud-editor:titlebar.redo')} tooltip={t('hud-editor:titlebar.redo.tip')} onClick={onRedo}>
          <Icon icon={TITLE_BAR_ICONS.redo} size={TITLE_BAR_ICON_SIZE} aria-hidden />
        </IconButton>
      </Box>

      <Box className="hud-titlebar__group">
        <Button variant="secondary" size="sm" disabled={busy || invalid} onClick={onSaveAs}>{t('hud-editor:preset-bar.text.save-as')}</Button>
        <Button variant="primary" size="sm" disabled={busy || invalid || (!dirty && !layout.builtIn)} onClick={onSave}>
          {layout.builtIn ? t('hud-editor:preset-bar.text.save-a-copy') : t('hud-editor:preset-bar.text.save')}
        </Button>
      </Box>
    </Box>
  );
};

export { EditorTitleBar };
