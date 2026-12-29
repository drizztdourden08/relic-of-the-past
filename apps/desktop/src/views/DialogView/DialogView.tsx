/* @layer renderer-hud @kind component */
import { useDialogSettingsStore } from '../../stores/dialog-settings-store';
import { useShownFrame } from './behavior/useShownFrame';
import { useDialogContent } from './behavior/useDialogContent';
import { DialogPicture } from './sub-components/DialogPicture';

const DialogView = () => {
  const look = useDialogSettingsStore();
  const shown = useShownFrame(look.autoSkipDialog);
  const content = useDialogContent(shown.frame, look);

  return <DialogPicture look={look} shown={shown} content={content} />;
};

export { DialogView };
