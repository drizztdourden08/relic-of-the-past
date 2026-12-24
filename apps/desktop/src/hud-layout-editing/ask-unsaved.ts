/* @layer renderer-components @kind logic */
import { confirmSave } from '@drizztdourden08/brock-react';
import type { Translate } from './translate.type';

const askUnsaved = async (t: Translate, save: () => Promise<boolean>): Promise<boolean> => {
  const answer = await confirmSave({
    title: t('hud-editor:unsaved.title'),
    message: t('hud-editor:unsaved.message'),
    cancelLabel: t('hud-editor:unsaved.stay'),
  });
  if (answer === 'cancel') return false;
  return answer === 'discard' ? true : save();
};

export { askUnsaved };
