/* @layer packages @kind logic */
import {
  EXCHANGE_WORDS, FIRST_MOVE, GAME_MEMORY_BYTES, MOST_MOVES, MOST_WRITES, MOVE, MOVE_WORDS, OWN_SWITCHES, SLOT, WRITE_VALUE_SHIFT,
} from './exchange.constants';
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
let lines = new Map();
let rooms = new Map();
let people = new Map();
let items = new Map();
let writes = 0;
let moves = 0;
let told = [];
let chance = 1;
let chanceFrame = -1;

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
const move = (kind, a = 0, b = 0, c = 0) => {
  if (moves >= ${MOST_MOVES}) throw new RangeError('A rule may ask for ${MOST_MOVES} moves in one go.');
  exchange.set([kind, a, b, c], ${FIRST_MOVE} + moves * ${MOVE_WORDS});
  moves += 1;
};
const numberOf = (list, what, key) => {
  const number = list.get(key);
  if (number === undefined) throw new RangeError('The mod has no ' + what + ' ' + key + '.');
  return number;
};
const nameIn = (list, number) => [...list].find(([, one]) => one === number)?.[0];
const lineOf = (key) => numberOf(lines, 'line', key);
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
const nameAt = (at) => {
  const code = game[0xe30 + at] & 0x1f;
  return game[0xdd0 + at] !== 0 && game[0xe20 + at] === 3 ? nameIn(people, code - (code >> 3)) : undefined;
};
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
  get free() {
    return (game[0x10] === 7 || game[0x10] === 9) && (game[0x11] | game[0x2e4] | game[0x301] | game[0x37a]) === 0;
  },
  heal: (amount) => { put(0xf36d, Math.min(game[0xf36d] + amount, game[0xf36c])); },
  give: (item) => { if (typeof item === 'string') move(${MOVE.item}, numberOf(items, 'item', item)); else move(${MOVE.give}, item); },
  say: (line) => { move(${MOVE.say}, typeof line === 'string' ? lineOf(line) : line); },
  line: (key) => lineOf(key),
  spawn: (type, x, y) => { move(${MOVE.spawn}, type, x, y); },
  openDoor: (door) => { move(${MOVE.openDoor}, door); },
  place: (person, x, y) => { move(${MOVE.person}, numberOf(people, 'person', person), x, y); },
  nameOf: (number) => nameIn(people, number),
  nameAt: (at) => nameAt(at),
  remove: (person) => {
    numberOf(people, 'person', person);
    for (let at = 0; at < 16; at += 1) if ((game[0xdd0 + at] === 8 || game[0xdd0 + at] === 9) && nameAt(at) === person) put(0xdd0 + at, 0);
  },
  itemOf: (number) => nameIn(items, number),
  enter: (room) => { move(${MOVE.enter}, numberOf(rooms, 'room', room)); },
  isIn: (room) => { const entrance = numberOf(rooms, 'room', room); return game[0x1b] !== 0 && game[0x10e] === entrance; },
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
  moves = 0;
  told = [];
  if (chanceFrame !== exchange[SLOT.frame]) {
    chanceFrame = exchange[SLOT.frame];
    chance = Math.imul(chanceFrame + 1, 0x9e3779b1) ^ exchange[SLOT.seed] | 1;
  }
  const answer = rules[HOOKS[exchange[SLOT.hook]]](context, exchange[SLOT.value], exchange[SLOT.about]);
  exchange[SLOT.writes] = writes;
  exchange[SLOT.told] = told.length;
  exchange[SLOT.moves] = moves;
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
  lines: (values) => { lines = new Map(Object.entries(parse(values))); },
  rooms: (values) => { rooms = new Map(Object.entries(parse(values))); },
  people: (values) => { people = new Map(Object.entries(parse(values))); },
  items: (values) => { items = new Map(Object.entries(parse(values))); },
  set: (values) => { settings = freeze(parse(values)); },
};
})()`;

export { INSIDE, MOST_TOLD };
