/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { declareName } from './declare-name';

const TERM_NAMES: NameDeclaration[] = [
  declareName('triforce', 'term', 'Triforce'),
  declareName('rupee', 'term', 'Rupee', { items: ['item-053'] }),
  declareName('wise-men', 'term', 'Wise Men'),
];

export { TERM_NAMES };
