/* @layer renderer-app @kind component */
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useShownFrame } from '@app/views/DialogView/behavior/useShownFrame';
import { DialogPicture } from '@app/views/DialogView/sub-components/DialogPicture';
import { useFeedDialogContent } from './useFeedDialogContent';

const StreamDialog = () => {
  const look = useDialogSettingsStore();
  const shown = useShownFrame(look.autoSkipDialog);
  const content = useFeedDialogContent(shown.frame, look);

  return <DialogPicture look={look} shown={shown} content={content} />;
};

export { StreamDialog };
