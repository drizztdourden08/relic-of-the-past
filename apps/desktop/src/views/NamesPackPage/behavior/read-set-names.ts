/* @layer renderer-components @kind logic */
import { getLanguageSet } from '@app/storage/languages-store';

const readSetNames = async (ids: string[]): Promise<Record<string, Record<string, string>>> => {
  const sets = await Promise.all(ids.map((id) => getLanguageSet(id).catch(() => null)));
  return Object.fromEntries(ids.map((id, at) => [
    id,
    Object.fromEntries((sets[at]?.nameVariables ?? []).map(({ key, value }) => [key, value.base])),
  ]));
};

export { readSetNames };
