/* @layer shared-storage @kind logic */
import type { NameValue } from '../../messages';
import { BASE_FORM } from '../../messages/names';
import { changesForm } from './changes-form';
import { formIds } from './form-ids';
import type { ProposalSource, WinningForms } from './from-patch.type';
import { voteKey } from './vote-key';
import { winnerOf } from './winner-of';

const winningForms = ({ key, current, votes, rules }: ProposalSource): WinningForms => {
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
  return { value, forms, seen, mixed };
};

export { winningForms };
