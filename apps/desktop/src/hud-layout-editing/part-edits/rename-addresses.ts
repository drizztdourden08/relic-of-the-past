/* @layer renderer-components @kind logic */
import { renameAddress, renameIds } from '@rotp/hud';
import { mapGiven } from './map-given';
import type { AddressInputs } from './part-edits.type';

const renameAddresses = <T>(value: T, names: ReadonlyMap<string, string>, inputs: AddressInputs): T =>
  [...inputs].reduce((done, [part, wanted]) => mapGiven(done, part, (given) => Object.fromEntries(
    Object.entries(given).map(([name, one]) => [name, wanted.includes(name) ? renameAddress(one, names) : one]),
  )), renameIds(value, names) as T);

export { renameAddresses };
