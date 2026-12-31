/* @layer packages @kind constants */
import { check } from './check';
import { guide } from './guide';
import { list } from './list';
import { newMod } from './new-mod';
import { pack } from './pack';

const COMMANDS = new Map<string, (given: readonly string[]) => number | Promise<number>>([
  ['new', newMod], ['check', check], ['pack', pack], ['guide', guide], ['list', list],
]);

const WRONG_USE = 2;

export { COMMANDS, WRONG_USE };
