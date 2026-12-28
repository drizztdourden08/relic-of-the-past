/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../messages';
import { languageFamily } from '../messages/names';
import { declarationOf } from '../messages/names/resolve/declaration-of';
import type { NameProposal } from './from-patch/from-patch.type';
import { NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePack, NamePackMeta } from './names-pack.type';
import { languageOfCode } from './pack-languages';

const packFromProposals = (base: Pick<LanguageSet, 'base' | 'nameVariables'>, proposals: NameProposal[], meta: NamePackMeta): NamePack => {
  const language = languageOfCode(languageFamily(base.base) ?? base.base);
  const picked = new Set(proposals.map((one) => one.key));

  return {
    ...meta,
    format: NAMES_PACK_FORMAT,
    languages: [language],
    declares: (base.nameVariables ?? []).filter((row) => row.origin === 'user' && picked.has(row.key)).map((row) => declarationOf(row)),
    values: { [language.key]: Object.fromEntries(proposals.map(({ key, value }) => [key, value])) },
  };
};

export { packFromProposals };
