/* @layer shared-game @kind data */
import type { NameDeclaration } from '../../variables/types';
import { declareName } from './declare-name';

const TERM_NAMES: NameDeclaration[] = [
  declareName('triforce', 'term', 'Triforce'),
  declareName('rupee', 'term', 'Rupee', { items: ['item-053'] }),
];

export { TERM_NAMES };
