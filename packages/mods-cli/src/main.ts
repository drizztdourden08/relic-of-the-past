/* @layer packages @kind logic */
import { setIssueMessages } from '@rotp/hud';
import { check } from './commands/check';
import { guide } from './commands/guide';
import { list } from './commands/list';
import { newMod } from './commands/new-mod';
import { pack } from './commands/pack';
import { APP_VERSION, HUD_MESSAGES } from './facts/app-facts.constants';
import { helpText } from './say/help-text';
import { UseError } from './say/use-error';

const COMMANDS = new Map<string, (given: readonly string[]) => number | Promise<number>>([
  ['new', newMod], ['check', check], ['pack', pack], ['guide', guide], ['list', list],
]);

const WRONG_USE = 2;

const run = async ([name = '--help', ...rest]: readonly string[]): Promise<number> => {
  if (name === '--version' || name === '-v') {
    console.log(APP_VERSION);
    return 0;
  }
  const command = COMMANDS.get(name);
  if (command !== undefined && !rest.includes('--help')) return command(rest);
  console.log(helpText());
  return command !== undefined || name === '--help' || name === '-h' || name === 'help' ? 0 : WRONG_USE;
};

setIssueMessages(HUD_MESSAGES);

try {
  process.exitCode = await run(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof UseError)) throw error;
  console.error(error.message);
  process.exitCode = WRONG_USE;
}
