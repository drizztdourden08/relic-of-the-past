/* @layer packages @kind logic */
import { setIssueMessages } from '@rotp/hud';
import { COMMANDS, WRONG_USE } from './commands/commands.constants';
import { APP_VERSION, HUD_MESSAGES } from './facts/app-facts.constants';
import { helpText } from './say/help-text';
import { UseError } from './say/use-error';
import { say } from './say/say';
import { sayWrong } from './say/say-wrong';

const run = async ([name = '--help', ...rest]: readonly string[]): Promise<number> => {
  if (name === '--version' || name === '-v') {
    say(APP_VERSION);
    return 0;
  }
  const command = COMMANDS.get(name);
  if (command !== undefined && !rest.includes('--help')) return command(rest);
  say(helpText());
  return command !== undefined || name === '--help' || name === '-h' || name === 'help' ? 0 : WRONG_USE;
};

setIssueMessages(HUD_MESSAGES);

try {
  process.exitCode = await run(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof UseError)) throw error;
  sayWrong(error.message);
  process.exitCode = WRONG_USE;
}
