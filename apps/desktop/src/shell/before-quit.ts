/* @layer renderer-app @kind logic */
import { closeRunBeforeQuit } from '@app/game/run';
import { startWatch } from '@app/mods/start/start-watch';

const beforeQuit = async (): Promise<'quit'> => {
  await startWatch.end().catch(() => undefined);
  return closeRunBeforeQuit();
};

export { beforeQuit };
