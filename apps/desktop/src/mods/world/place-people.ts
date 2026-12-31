/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import type { RuleLines, RulePeople } from '@rotp/mod-rules';
import { MOST_PEOPLE, packPeople } from '@rotp/mods';
import { showPeople } from '@app/game/sprite-packs';
import { log } from '@app/log-bus';
import { heldPeople } from './held-people';
import type { ModWorld } from './mod-world.type';
import { NOBODY } from './place-people.constants';

const lineOf = (lines: RuleLines | undefined, says: string | undefined): number => (says === undefined ? 0 : lines?.[says] ?? 0);

const placePeople = (module: EmscriptenModule, mods: ModWorld['mods'], lines: Readonly<Record<string, RuleLines>>): Readonly<Record<string, RulePeople>> => {
  const all = mods.flatMap(({ id, manifest: { version }, people }) => Object.entries(people).map(([name, person]) => ({ id, name, person, key: `${id}@${version}:${name}` })));
  const placed = all.slice(0, MOST_PEOPLE).map((one, number) => ({ ...one, number }));
  if (placed.length < all.length) log.app(`The mods bring ${all.length} people, and the game holds ${MOST_PEOPLE}. The last ones are left out.`, 'warn');
  const numbers = Object.fromEntries(mods.map(({ id }) => [id, Object.fromEntries(placed.filter((one) => one.id === id).map(({ name, number }) => [name, number]))]));
  const key = JSON.stringify(placed.map(({ id, key: person, person: { says } }) => [person, lineOf(lines[id], says)]));
  const known = heldPeople.module === module ? heldPeople.key : NOBODY;
  Object.assign(heldPeople, { module, key });
  if (key === known) return numbers;
  const bytes = packPeople(placed.map(({ id, person }) => ({ person, line: lineOf(lines[id], person.says) })));
  module.ccall('WasmSetModPeople', 'number', ['array', 'number'], [bytes, bytes.length]);
  showPeople(module, placed.map(({ number, person: { picture } }) => ({ number, ...picture })), placed.map((one) => one.key).join());
  return numbers;
};

export { placePeople };
