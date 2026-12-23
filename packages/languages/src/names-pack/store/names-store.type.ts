/* @layer shared-storage @kind types */
type NamePackSummary = {
  id: string;
  title: string;
  author: string;
  version: string;
  description: string;
  languages: string[];
  count: number;
};

export type { NamePackSummary };
