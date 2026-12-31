/* @layer packages @kind logic */
import { prepareEngine } from '@rotp/mod-rules';
import type { CountedEngine } from '@rotp/mod-rules';
import { ENGINE_FILE } from './app-facts.constants';

let engine: Promise<CountedEngine> | null = null;

const rulesEngine = (): Promise<CountedEngine> => {
  engine ??= prepareEngine(new Uint8Array(ENGINE_FILE));
  return engine;
};

export { rulesEngine };
