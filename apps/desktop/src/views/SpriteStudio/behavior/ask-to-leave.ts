/* @layer renderer-components @kind logic */
import { confirmSave } from '@drizztdourden08/brock-react';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { OpenDrawing } from './open-drawing.type';

const askToLeave = async (t: I18n['t'], { name, save }: Pick<OpenDrawing, 'name' | 'save'>): Promise<boolean> => {
  const answer = await confirmSave({
    title: t('views-sprite-studio:leave.title'),
    message: t('views-sprite-studio:leave.message', { name }),
    confirmLabel: t('views-sprite-studio:action.save'),
    discardLabel: t('views-sprite-studio:leave.discard'),
    cancelLabel: t('views-sprite-studio:leave.keep'),
  });
  return answer === 'save' ? save() : answer === 'discard';
};

export { askToLeave };
