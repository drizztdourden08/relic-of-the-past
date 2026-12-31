/* @layer packages @kind constants */
import { RULE_HOOKS } from '@rotp/mod-rules';
import { MOST_NOTE_BYTES, STEPS_PER_FRAME } from '@rotp/mod-rules/reference';
import type { Sayers } from './said.type';

const adviceFor = (hook: string, detail: string): string => {
  if (hook === 'memory') return `less into memory: plain data, ${MOST_NOTE_BYTES} bytes as JSON.`;
  if (detail.includes('steps')) return `less work in one frame. ${STEPS_PER_FRAME} steps are the limit for all events of a frame together. Look for a loop without an end.`;
  return 'a rule that cannot fail here. The app stops the whole mod at the first failure.';
};

const RULES_SAYERS: Sayers<'rules-load' | 'rules-unknown' | 'rules-not-asked' | 'rules-not-there' | 'rules-stop' | 'rules-heavy' | 'rules-no-sprites' | 'spawn-refused'> = {
  'rules-load': ({ detail }) => ({ wrong: detail, write: 'a script that calls defineRules({ ... }) once. No import and no export.' }),
  'rules-unknown': ({ detail }) => ({ wrong: `There is no event "${detail}".`, write: `one of ${RULE_HOOKS.join(', ')}, or the list "sprites".` }),
  'rules-not-asked': ({ detail }) => ({ wrong: `The rule "${detail}" is never called, because mod.json does not ask for it.`, write: `"${detail}" into "hooks" of the access "game.rules".` }),
  'rules-not-there': ({ detail }) => ({ wrong: `mod.json asks for the event "${detail}", and the rules have no such function.`, write: `${detail}: (context, value, about) => { ... } in defineRules, or take "${detail}" out of "hooks".` }),
  'spawn-refused': ({ detail }) => ({ wrong: `game.spawn refuses the type ${detail}, because it only works in its own scene.`, write: 'another type from "rotp-mod list sprites".' }),
  'rules-no-sprites': () => ({ wrong: 'The rule "sprite" is never called without a list of types.', write: 'sprites: [0x42] beside it in defineRules, with the types it is for.' }),
  'rules-stop': ({ hook, detail }) => ({ wrong: `The trial of "${hook}" stopped the mod: ${detail}`, write: adviceFor(hook, detail) }),
  'rules-heavy': ({ steps, most }) => ({ wrong: `The rules take ${steps} steps in one frame. More than ${most} can make the game slow on a phone.`, write: 'less work in each frame, for example only every 10th one.' }),
};

export { RULES_SAYERS };
