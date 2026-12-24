/* @layer shared-storage @kind types */
import type { NameValue } from '../../messages';
import type { GrammarRules } from '../../messages/names';

type NameProposal = {
  key: string;
  label: string;
  from: string;
  to: string;
  seen: number;
  mixed: boolean;
  value: NameValue;
};

type PatchNames = { proposals: NameProposal[]; compared: number; unread: number };

type NameSighting = { key: string; form: string; text: string };

type Votes = Map<string, Map<string, number>>;

type VoteTally = { votes: Votes; compared: number; unread: number };

type VoteWinner = { text: string; seen: number; mixed: boolean };

type ProposalSource = {
  key: string;
  label: string;
  current: NameValue;
  votes: Votes;
  rules: GrammarRules;
};

type WinningForms = { value: NameValue; forms: Record<string, string>; seen: number; mixed: boolean };

type FormCheck = {
  form: string;
  current: NameValue;
  value: NameValue;
  rules: GrammarRules;
};

export type { FormCheck, NameProposal, NameSighting, PatchNames, ProposalSource, VoteTally, Votes, VoteWinner, WinningForms };
