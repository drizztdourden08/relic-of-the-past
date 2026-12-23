/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../messages';
import { layerNames, nameCatalog, rulesFor } from '../messages/names';
import { collectVotes } from './from-patch/collect-votes';
import type { NameProposal, PatchNames } from './from-patch/from-patch.type';
import { proposalOf } from './from-patch/proposal-of';

const namesFromPatchedSet = (base: LanguageSet, patched: LanguageSet): PatchNames => {
  const rules = rulesFor(base.base);
  const index = layerNames({ catalog: nameCatalog.all(), set: base, packs: [] });
  const { votes, compared, unread } = collectVotes(base, patched);
  const proposals: NameProposal[] = [];

  for (const [key, entry] of index) {
    const current = entry.layers[0]?.value;
    if (!current) continue;
    const proposal = proposalOf({ key, label: entry.declaration.label, current, votes, rules });
    if (proposal) proposals.push(proposal);
  }
  return { proposals, compared, unread };
};

export { namesFromPatchedSet };
