/* @layer shared-storage @kind logic */
import type { LanguageSet, NameValue } from '../messages';
import { languageFamily } from '../messages/names';
import type { NameProposal } from './from-patch/from-patch.type';
import { NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePack, NamePackMeta } from './names-pack.type';

const packFromProposals = (base: Pick<LanguageSet, 'base' | 'nameVariables'>, proposals: NameProposal[], meta: NamePackMeta): NamePack => {
  const family = languageFamily(base.base);
  if (family === null) throw new Error(`A names pack cannot be made from a set based on "${base.base}".`);

  const picked = new Set(proposals.map((one) => one.key));
  const names: Record<string, NameValue> = {};
  for (const proposal of proposals) names[proposal.key] = proposal.value;

  const declares = (base.nameVariables ?? [])
    .filter((row) => row.origin === 'user' && picked.has(row.key))
    .map(({ key, category, label, origin, menuSlots, records, note }) => (
      { key, category, label, origin, menuSlots, records, ...(note === undefined ? {} : { note }) }
    ));

  return { ...meta, format: NAMES_PACK_FORMAT, declares, values: { [family]: names } };
};

export { packFromProposals };
