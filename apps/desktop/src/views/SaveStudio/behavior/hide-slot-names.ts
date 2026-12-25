/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SlotEntry } from '../SaveStudio.type';

const hideSlotNames = (slots: readonly SlotEntry[], t: I18n['t']): SlotEntry[] =>
  slots.map((entry) => (entry.name === null ? entry : { ...entry, name: t('save-studio:slot.file', { file: entry.slot + 1 }) }));

export { hideSlotNames };
