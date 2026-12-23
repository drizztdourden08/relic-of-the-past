/* @layer shared-storage @kind logic */
import type { NameValue } from '../../messages';
import { BASE_FORM } from '../../messages/names';
import { baseFromSpelling } from './base-from-spelling';
import { changesForm } from './changes-form';
import { formIds } from './form-ids';
import type { NameProposal, ProposalSource } from './from-patch.type';
import { voteKey } from './vote-key';
import { winnerOf } from './winner-of';

const proposalOf = ({ key, label, current, votes, rules }: ProposalSource): NameProposal | null => {
  const value: NameValue = { base: current.base, ...(current.grammar ? { grammar: { ...current.grammar } } : {}) };
  const forms: Record<string, string> = {};
  let seen = 0;
  let mixed = false;
  for (const form of formIds(current, rules)) {
    const winner = winnerOf(votes.get(voteKey({ key, form })));
    if (!winner || !changesForm(winner.text, { form, current, value, rules })) continue;
    if (form === BASE_FORM) value.base = winner.text;
    else forms[form] = winner.text;
    seen += winner.seen;
    mixed ||= winner.mixed;
  }
  if (seen === 0) return null;
  if (!votes.has(voteKey({ key, form: BASE_FORM }))) value.base = baseFromSpelling(forms, current.base);
  const kept = value.base === current.base ? { ...current.forms, ...forms } : forms;
  if (Object.keys(kept).length > 0) value.forms = kept;
  return { key, label, from: current.base, to: value.base, seen, mixed, value };
};

export { proposalOf };
