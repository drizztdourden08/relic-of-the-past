/* @layer shared-run @kind types */
type ModSettings = Readonly<Record<string, string | number | boolean>>;

interface ProofModFile { checksum: number; mods: unknown }

interface ProofMod {
  id: string;
  version: string;
  code: number;
  allowed: readonly string[];
  settings: ModSettings;
  lines: Readonly<Record<string, number>>;
  rooms: Readonly<Record<string, number>>;
  people: Readonly<Record<string, number>>;
  items: Readonly<Record<string, number>>;
}

interface ProofMods {
  engine: string;
  seed: number;
  list: readonly ProofMod[];
  files: readonly ProofModFile[];
}

type NamedMod = Omit<ProofMod, 'code'> & { code: Uint8Array };

type NamedMods = Omit<ProofMods, 'list' | 'files'> & { list: readonly NamedMod[] };

type PlayedMods = NamedMods & Pick<ProofMods, 'files'>;

export type { NamedMod, NamedMods, PlayedMods, ProofModFile, ProofMods };
