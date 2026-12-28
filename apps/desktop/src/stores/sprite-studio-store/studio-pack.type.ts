/* @layer renderer-stores @kind types */
type StudioReplacement = { target: string; cells: Record<string, Uint8Array>; palettes: Record<string, string[]> };

type StudioPackOrigin = 'mine' | 'hookshop';

type StudioPack = {
  id: string;
  name: string;
  author: string;
  version: string;
  license: string;
  description: string;
  origin: StudioPackOrigin;
  on: boolean;
  edited: boolean;
  mayRepackage: boolean;
  replacements: StudioReplacement[];
  roomPatches: string[];
};

export type { StudioPack, StudioPackOrigin, StudioReplacement };
