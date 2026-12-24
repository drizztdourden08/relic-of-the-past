/* @layer shared-storage @kind logic */
import { BASE_FORM } from '../../messages/names';
import { baseFromSpelling } from './base-from-spelling';
import type { NameProposal, ProposalSource } from './from-patch.type';
import { voteKey } from './vote-key';
import { winningForms } from './winning-forms';

const proposalOf = (source: ProposalSource): NameProposal | null => {
  const { key, label, current, votes } = source;
  const { value, forms, seen, mixed } = winningForms(source);
  if (seen === 0) return null;
  if (!votes.has(voteKey({ key, form: BASE_FORM }))) value.base = baseFromSpelling(forms, current.base);
  const kept = value.base === current.base ? { ...current.forms, ...forms } : forms;
  if (Object.keys(kept).length > 0) value.forms = kept;
  return { key, label, from: current.base, to: value.base, seen, mixed, value };
};

export { proposalOf };
