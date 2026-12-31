/* @layer packages @kind logic */
import { EXCHANGE_WORDS, GAME_MEMORY_BYTES, MOST_WRITES, OWN_SWITCHES, SLOT, WRITE_VALUE_SHIFT } from './exchange.constants';
import { RULE_HOOKS } from './hooks.constants';

const MOST_TOLD = 32;

const INSIDE = `(() => {
'use strict';
const HOOKS = ${JSON.stringify(RULE_HOOKS)};
const SLOT = ${JSON.stringify(SLOT)};
const game = new Uint8Array(${GAME_MEMORY_BYTES});
const exchange = new Int32Array(${EXCHANGE_WORDS});
const { parse, stringify } = JSON;
const { freeze, keys } = Object;
let rules = null;
let memory = {};
let settings = freeze({});
let writes = 0;
let told = [];
let chance = 1;

const inside = (at) => {
  if (!(at >= 0 && at < ${GAME_MEMORY_BYTES})) throw new RangeError('The game has no memory at ' + at + '.');
  return at | 0;
};
const put = (place, value) => {
  const at = inside(place);
  if (at >= ${OWN_SWITCHES.first} && at <= ${OWN_SWITCHES.last}) throw new RangeError('The switches of the app at ' + at + ' are not for mods.');
  if (writes >= ${MOST_WRITES}) throw new RangeError('A rule may write ${MOST_WRITES} bytes in one go.');
  game[at] = value;
  exchange[SLOT.firstWrite + writes] = at | (value & 255) << ${WRITE_VALUE_SHIFT};
  writes += 1;
};
const word = (at) => game[at] | game[at + 1] << 8;
const ram = freeze({
  read: (at, bytes) => {
    const value = game[at];
    if (value === undefined) inside(at);
    return bytes === 2 ? value | game[at + 1] << 8 : value;
  },
  write: (at, value, bytes) => { put(at, value); if (bytes === 2) put(at + 1, value >> 8); },
  bytes: (at, length) => game.slice(inside(at), inside(at + length - 1) + 1),
});
const facts = freeze({
  get inPlay() { return (game[0x10] === 7 || game[0x10] === 9) && game[0x11] === 0; },
  get indoors() { return game[0x1b] !== 0; },
  get room() { return word(0xa0); },
  get area() { return word(0x8a); },
  get x() { return word(0x22); },
  get y() { return word(0x20); },
  get health() { return game[0xf36d]; },
  get maxHealth() { return game[0xf36c]; },
  get rupees() { return word(0xf360); },
  heal: (amount) => { put(0xf36d, Math.min(game[0xf36d] + amount, game[0xf36c])); },
});
const random = () => {
  chance ^= chance << 13;
  chance ^= chance >>> 17;
  chance ^= chance << 5;
  return (chance >>> 0) / 4294967296;
};
const tell = (name, value) => {
  if (told.length >= ${MOST_TOLD}) throw new RangeError('A rule may send ${MOST_TOLD} messages in one go.');
  told.push([String(name), value === undefined ? null : value]);
};
const context = freeze({ game: facts, ram, random, tell, get memory() { return memory; }, get settings() { return settings; } });

const run = () => {
  writes = 0;
  told = [];
  chance = Math.imul(exchange[SLOT.frame] + 1, 0x9e3779b1) ^ Math.imul(exchange[SLOT.hook] + 1, 0x85ebca6b) ^ exchange[SLOT.seed] | 1;
  const answer = rules[HOOKS[exchange[SLOT.hook]]](context, exchange[SLOT.value], exchange[SLOT.about]);
  exchange[SLOT.writes] = writes;
  exchange[SLOT.told] = told.length;
  exchange[SLOT.answered] = answer === undefined ? 0 : 1;
  exchange[SLOT.answer] = answer;
};

Math.random = random;
globalThis.defineRules = (given) => {
  if (given === null || typeof given !== 'object') throw new TypeError('defineRules takes an object of rules.');
  rules = given;
};
delete globalThis.eval;
delete globalThis.queueMicrotask;
delete globalThis.SharedArrayBuffer;
for (const one of [() => {}, function* () {}, async () => {}, async function* () {}]) {
  Object.defineProperty(Object.getPrototypeOf(one), 'constructor', { value: undefined });
}
delete globalThis.Function;
return {
  game: game.buffer,
  exchange: exchange.buffer,
  run,
  ready: () => stringify(rules === null ? null : { hooks: HOOKS.filter((name) => typeof rules[name] === 'function'), sprites: rules.sprites ?? [] }),
  told: () => stringify(told),
  save: () => stringify(memory),
  load: (note) => { memory = parse(note); },
  set: (values) => { settings = freeze(parse(values)); },
};
})()`;

export { INSIDE };
