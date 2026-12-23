/* @layer shared-game @kind logic */
import type { SetNameVariable } from '../../variables/types';
import { cloneValue } from './clone-value';

const setForm = (row: SetNameVariable, form: string, text: string): void => {
  row.value.forms = { ...row.value.forms, [form]: text };
  const authored = row.authored ?? cloneValue(row.value);
  authored.forms = { ...authored.forms, [form]: text };
  row.authored = authored;
};

export { setForm };
