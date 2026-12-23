/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { declareName } from './declare-name';

const CHARACTER_NAMES: NameDeclaration[] = [
  declareName('zelda', 'character', 'Zelda'),
  declareName('ganon', 'character', 'Ganon'),
  declareName('agahnim', 'character', 'Agahnim'),
  declareName('sahasrahla', 'character', 'Sahasrahla', { checks: ['check-033'] }),
  declareName('king-zora', 'character', 'King Zora', { checks: ['check-019'] }),
  declareName('old-man', 'character', 'Old Man', { checks: ['check-060'] }),
  declareName('kiki', 'character', 'Kiki'),
  declareName('blind', 'character', 'Blind'),
];

export { CHARACTER_NAMES };
