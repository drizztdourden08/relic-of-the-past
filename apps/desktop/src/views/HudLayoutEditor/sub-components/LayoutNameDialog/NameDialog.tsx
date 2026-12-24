/* @layer renderer-components @kind component */
import { Box, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useNameEntry } from './behavior/useNameEntry';
import './LayoutNameDialog.css';
import type { NameDialogProps } from './LayoutNameDialog.type';

const NameDialog = (props: NameDialogProps) => {
  const { naming, title, message, confirmLabel, fieldLabel, placeholder, children } = props;
  const entry = useNameEntry(naming);

  return (
    <Dialog
      open={Boolean(naming.request)}
      title={title}
      message={message}
      confirmLabel={confirmLabel}
      confirmDisabled={Boolean(entry.problem)}
      onConfirm={entry.submit}
      onCancel={naming.cancel}
    >
      <Box className="hud-name-dialog">
        <TextInput
          autoFocus
          grow
          value={entry.name}
          invalid={Boolean(entry.shownProblem)}
          placeholder={placeholder}
          aria-label={fieldLabel}
          onChange={(event) => entry.type(event.target.value)}
          onEnter={entry.submit}
        />
        {children}
        {entry.shownProblem && <Text className="hud-name-dialog__problem" role="alert">{entry.shownProblem}</Text>}
      </Box>
    </Dialog>
  );
};

export { NameDialog };
