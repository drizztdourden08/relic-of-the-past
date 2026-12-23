/* @layer shared-storage @kind types */
import type { NameValue } from '../../messages';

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

export type { NameProposal, NameSighting, PatchNames };
