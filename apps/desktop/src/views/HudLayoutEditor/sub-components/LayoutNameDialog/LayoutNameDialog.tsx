/* @layer renderer-components @kind component */
import { Box, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { useNameEntry } from './behavior/useNameEntry';
import './LayoutNameDialog.css';
import type { LayoutNameDialogProps } from './LayoutNameDialog.type';

const LayoutNameDialog = (props: LayoutNameDialogProps) => {
  const t = useT();
  const { naming } = props;
  const { request, cancel } = naming;
  const entry = useNameEntry(naming);
  const renaming = request?.mode === 'rename';

  return (
    <Dialog
      open={Boolean(request)}
      title={renaming ? t('hud-editor:name.rename.title') : t('hud-editor:name.save-as.title')}
      message={renaming ? t('hud-editor:name.rename.message') : t('hud-editor:name.save-as.message')}
      confirmLabel={renaming ? t('hud-editor:titlebar.rename') : t('hud-editor:preset-bar.text.save')}
      confirmDisabled={Boolean(entry.problem)}
      onConfirm={entry.submit}
      onCancel={cancel}
    >
      <Box className="hud-name-dialog">
        <TextInput
          autoFocus
          grow
          value={entry.name}
          invalid={Boolean(entry.shownProblem)}
          placeholder={t('hud-editor:preset-bar.placeholder.layout-name')}
          aria-label={t('hud-editor:preset-bar.aria.layout-name')}
          onChange={(event) => entry.type(event.target.value)}
          onEnter={entry.submit}
        />
        {entry.shownProblem && <Text className="hud-name-dialog__problem" role="alert">{entry.shownProblem}</Text>}
      </Box>
    </Dialog>
  );
};

export { LayoutNameDialog };
