/* @layer packages @kind logic */
import { countSteps } from '../count-steps/count-steps';
import { COUNTED_SHA256, ENGINE_SHA256, ENGINE_VERSION } from './engine.constants';
import type { CountedEngine } from './engine.type';
import { sha256Of } from './sha256-of';

const prepareEngine = async (file: Uint8Array<ArrayBuffer>): Promise<CountedEngine> => {
  if (await sha256Of(file) !== ENGINE_SHA256) throw new Error(`The file of ${ENGINE_VERSION} is not the one this app was made with.`);
  const counted = countSteps(file);
  const sha256 = await sha256Of(counted);
  if (sha256 !== COUNTED_SHA256) throw new Error(`The step counter wrote another file than expected: ${sha256}`);
  return { module: await WebAssembly.compile(counted), sha256 };
};

export { prepareEngine };
