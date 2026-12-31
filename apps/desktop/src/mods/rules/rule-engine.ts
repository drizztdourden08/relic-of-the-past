/* @layer renderer-other @kind logic */
import engineUrl from 'quickjs-wasi/quickjs.wasm?url';
import { prepareEngine } from '@rotp/mod-rules';
import type { CountedEngine } from '@rotp/mod-rules';

let engine: Promise<CountedEngine> | null = null;

const load = async (): Promise<CountedEngine> => {
  const answer = await fetch(engineUrl);
  return prepareEngine(new Uint8Array(await answer.arrayBuffer()));
};

const ruleEngine = (): Promise<CountedEngine> => {
  engine ??= load().catch((error: unknown) => {
    engine = null;
    throw error;
  });
  return engine;
};

export { ruleEngine };
