/* @layer shared-game @kind logic */
import type { NameDeclaration } from '../../variables/types';

const userDeclaration = (key: string, label: string): NameDeclaration => ({
  key,
  category: 'custom',
  label: label.length > 0 ? label : key,
  origin: 'user',
  menuSlots: [],
  records: [],
});

export { userDeclaration };
