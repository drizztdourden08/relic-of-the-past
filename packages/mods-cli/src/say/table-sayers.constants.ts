/* @layer packages @kind constants */
import { DROPS, HARMS, MOST_ENEMY_HEALTH, MOST_RUPEES, PACK_PLACES, PRIZES, SELLERS, SHELF_GOODS } from '@rotp/mods/reference';
import type { Sayers } from './said.type';

const PACKS = DROPS.filter((name) => name !== 'nothing').join(', ');

const TABLE_ADVICE: readonly (readonly [test: RegExp, write: string])[] = [
  [/^tables\/prices/, `one of ${[...Object.keys(SHELF_GOODS), ...Object.keys(SELLERS)].join(', ')}, each with a whole number from 0 to ${MOST_RUPEES}.`],
  [/^tables\/drops/, `one of the packs ${PACKS}, each with a list of 1 to ${PACK_PLACES} of these: ${PRIZES.join(', ')}.`],
  [/^tables\/enemies/, `"0x41": { "health": 1 to ${MOST_ENEMY_HEALTH}, "harm": one of ${HARMS.join(', ')}, "drops": one of ${DROPS.join(', ')} }. Each field may be left out.`],
];

const TABLE_SAYERS: Sayers<'bad-table' | 'table-enemy'> = {
  'bad-table': ({ file, detail }) => ({ wrong: `This table cannot be used: ${detail}`, write: TABLE_ADVICE.find(([test]) => test.test(file))?.[1] ?? 'what "rotp-mod guide tables" says.' }),
  'table-enemy': ({ type }) => ({ wrong: `The type ${type} is not an ordinary enemy, so a table cannot change it.`, write: 'a type from "rotp-mod list enemies".' }),
};

export { TABLE_SAYERS };
