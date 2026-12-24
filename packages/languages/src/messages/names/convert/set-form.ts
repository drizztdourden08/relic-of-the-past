/* @layer shared-game @kind logic */
import type { SetNameVariable } from '../../variables/types';
import { cloneValue } from './clone-value';

const setForm = (row: SetNameVariable, form: string, text: string): void => {
  const authored = row.authored ?? cloneValue(row.value);
  const isRenamed = JSON.stringify(row.value) !== JSON.stringify(authored);
  authored.forms = { ...authored.forms, [form]: text };
  row.authored = authored;
  if (!isRenamed) row.value.forms = { ...row.value.forms, [form]: text };
};

export { setForm };
