/* @layer renderer-components @kind logic */
import type { PackNames } from '@rotp/languages';
import { readNamesPack } from '@app/storage/names-packs-store';

const readPacks = async (ids: readonly string[]): Promise<PackNames[]> => {
  const found = await Promise.all(ids.map((id) => readNamesPack(id).catch(() => null)));
  return found.flatMap((pack) => (pack ? [{ id: pack.id, declares: pack.declares, values: pack.values }] : []));
};

export { readPacks };
