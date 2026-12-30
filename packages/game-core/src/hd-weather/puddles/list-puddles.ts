/* @layer bridge-wasm @kind logic */
import { LIST_LENGTH, ROOMS_PER_NUMBER } from './puddles.constants';
import type { PuddleDraft } from './puddles.type';

const listPuddles = ({ bare, grown, wanted }: PuddleDraft): Float32Array => {
  const list = new Float32Array(LIST_LENGTH), byOrder = [...grown].sort((one, other) => one.order - other.order);
  for (const { room, size } of [...bare, ...byOrder.slice(0, Math.max(0, wanted - bare.length))]) {
    const at = Math.floor(room / ROOMS_PER_NUMBER);
    list[at] = (list[at] ?? 0) + size * 4 ** (room % ROOMS_PER_NUMBER);
  }
  return list;
};

export { listPuddles };
