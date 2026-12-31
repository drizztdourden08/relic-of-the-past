/* @layer packages @kind logic */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { openRulesBox, prepareEngine } from '@rotp/mod-rules';
import { GAME_MEMORY_BYTES } from '@rotp/mod-rules/reference';

const PROBE = `defineRules({ frame: (context) => {
  const names = Object.keys(context).flatMap((name) => ['game', 'ram'].includes(name) ? Object.keys(context[name]).map((inner) => name + '.' + inner) : [name]);
  context.tell('names', names);
} });`;

const ruleCallsNow = async (): Promise<string[]> => {
  const file = createRequire(import.meta.url).resolve('quickjs-wasi/quickjs.wasm');
  const { module } = await prepareEngine(new Uint8Array(readFileSync(file)));
  const box = openRulesBox({ module, code: PROBE, seed: 1, settings: {} });
  const answer = box.run({ hook: 'frame', value: 0, about: 0, frame: 0, game: new Uint8Array(GAME_MEMORY_BYTES) });
  if (!answer.ok) throw new Error(answer.text);
  return answer.told[0]?.value as string[];
};

export { ruleCallsNow };
