/* @layer renderer-lib @kind logic */
import { setPlatformPorts } from '@drizztdourden08/brock-react';
import { createPageFiles } from './create-page-files';
import type { FileAnswer, SetupAnswer, SetupJob } from './race-setup.type';
import { makePageCore } from './make-page-core';
import { setupOfRace } from './setup-of-race';

const answerOf = async (job: SetupJob): Promise<SetupAnswer> => {
  try {
    return { kind: 'setup', ok: true, setup: await setupOfRace({ ...job, core: await makePageCore(job.core) }) };
  } catch (error) {
    return { kind: 'setup', ok: false, error: error instanceof Error ? error.message : String(error) };
  }
};

const answerSetupJob = (port: MessagePort): void => {
  const { files, take } = createPageFiles(port);
  port.onmessage = ({ data }: MessageEvent<SetupJob | FileAnswer>) => {
    if (data.kind === 'file') {
      take(data);
      return;
    }
    setPlatformPorts({ web: { files: () => files(data.profile.id) } });
    void answerOf(data).then((answer) => { port.postMessage(answer); });
  };
};

export { answerSetupJob };
