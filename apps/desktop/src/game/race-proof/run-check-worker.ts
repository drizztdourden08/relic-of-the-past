/* @layer renderer-lib @kind logic */
import CheckWorker from './check-proof-worker?worker';
import type { ProofAnswer, ProofJob } from './race-proof.type';

const runCheckWorker = (job: ProofJob): Promise<ProofAnswer> => new Promise((resolve) => {
  const worker = new CheckWorker();
  const finish = (result: ProofAnswer): void => {
    worker.terminate();
    resolve(result);
  };
  worker.onmessage = ({ data }: MessageEvent<ProofAnswer>) => { finish(data); };
  worker.onerror = ({ message }) => { finish({ ok: false, error: message }); };
  worker.postMessage(job);
});

export { runCheckWorker };
