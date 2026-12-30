/* @layer renderer-lib @kind logic */
import type { RaceSetupCalls } from '@rotp/run-proof';
import type { FileAsk, SetupAnswer, SetupJob } from '@app/race-setup/race-setup.type';
import { SETUP_WAIT_MS } from '../race-proof.constants';
import { fileAnswerOf } from './file-answer-of';
import { openSetupPage } from './open-setup-page';

const answerFrom = (port: MessagePort, job: SetupJob): Promise<RaceSetupCalls> => new Promise((resolve, reject) => {
  const late = setTimeout(() => { reject(new Error('the setup took too long')); }, SETUP_WAIT_MS);
  port.onmessage = ({ data }: MessageEvent<FileAsk | SetupAnswer>) => {
    if (data.kind === 'ask') {
      void fileAnswerOf(data).then((answer) => { port.postMessage(answer); });
      return;
    }
    clearTimeout(late);
    if (data.ok) resolve(data.setup);
    else reject(new Error(data.error));
  };
  port.postMessage(job);
});

const askRaceSetup = async (job: SetupJob): Promise<RaceSetupCalls> => {
  const { port, close } = await openSetupPage();
  try {
    return await answerFrom(port, job);
  } finally {
    close();
  }
};

export { askRaceSetup };
