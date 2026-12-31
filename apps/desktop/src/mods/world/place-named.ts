/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import type { RuleLines } from '@rotp/mod-rules';
import { FIRST_ITEM_NUMBER, MOST_ITEMS, MOST_PEOPLE, packItems, packPeople } from '@rotp/mods';
import { showModSprites } from '@app/game/sprite-packs';
import { heldNames } from './held-names';
import type { ModWorld, NamedNumbers } from './mod-world.type';
import { numberAll } from './number-all';
import { NOTHING_NAMED } from './place-named.constants';

const lineOf = (lines: RuleLines | undefined, says: string | undefined): number => (says === undefined ? 0 : lines?.[says] ?? 0);

const placeNamed = (module: EmscriptenModule, mods: ModWorld['mods'], lines: Readonly<Record<string, RuleLines>>): NamedNumbers => {
  const about = mods.map(({ id, manifest: { version }, people, items }) => ({ id, version, people, items }));
  const people = numberAll(about.map((mod) => ({ ...mod, things: mod.people })), { most: MOST_PEOPLE, what: 'people' });
  const items = numberAll(about.map((mod) => ({ ...mod, things: mod.items })), { most: MOST_ITEMS, what: 'items' });
  const linesOf = [...people.placed, ...items.placed].map(({ id, thing: { says } }) => lineOf(lines[id], says));
  const names = [...people.placed, ...items.placed].map(({ key }, at) => [key, linesOf[at]]);
  const key = JSON.stringify(names), known = heldNames.module === module ? heldNames.key : NOTHING_NAMED;
  const numbers = { people: people.numbers, items: items.numbers };
  Object.assign(heldNames, { module, key });
  if (key === known) return numbers;
  const send = (call: string, bytes: Uint8Array): void => { module.ccall(call, 'number', ['array', 'number'], [bytes, bytes.length]); };
  send('WasmSetModPeople', packPeople(people.placed.map(({ thing }, at) => ({ person: thing, line: linesOf[at] ?? 0 }))));
  send('WasmSetModItems', packItems(linesOf.slice(people.placed.length)));
  showModSprites(module, {
    people: people.placed.map(({ number, thing: { picture } }) => ({ number, ...picture })),
    items: items.placed.map(({ number, thing: { picture } }) => ({ number: FIRST_ITEM_NUMBER + number, ...picture })),
    key,
  });
  return numbers;
};

export { placeNamed };
