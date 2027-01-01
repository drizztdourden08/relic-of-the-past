/* @layer renderer-components @kind component */
import { useFilesLayout } from '../../FileSelectView/behavior/useFilesLayout';
import { GameOverChoices } from '../../GameOverChoices/GameOverChoices';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { DialogView } from '../../DialogView';

const DialogOrDeathChoices = ({ gameMode }: { gameMode: string }) => {
  const filesLayout = useFilesLayout();
  const hasDeathMenu = gameMode === 'game_over' && filesLayout !== null;
  const enhancedDialogBox = useDialogSettingsStore((s) => s.box) === 'enhanced';
  if (hasDeathMenu) return <GameOverChoices layout={filesLayout} />;
  return enhancedDialogBox ? <DialogView /> : null;
};

export { DialogOrDeathChoices };
