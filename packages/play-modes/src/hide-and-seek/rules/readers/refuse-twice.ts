/* @layer package @kind logic */
import type { Refuse } from '../refusal.type';

const refuseTwice = (values: readonly unknown[], field: string, refuse: Refuse): void => {
  if (new Set(values).size < values.length) refuse(field, 'twice');
};

export { refuseTwice };
