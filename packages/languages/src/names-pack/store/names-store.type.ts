/* @layer shared-storage @kind types */
import type { PackLanguage } from '../names-pack.type';

type NamePackSummary = {
  id: string;
  title: string;
  author: string;
  version: string;
  description: string;
  languages: PackLanguage[];
  count: number;
  builtin?: boolean;
};

export type { NamePackSummary };
