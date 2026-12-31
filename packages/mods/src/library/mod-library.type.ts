/* @layer packages @kind types */
interface KeptVersion {
  version: string;
  sha256: string;
}

interface ModAbout {
  granted: readonly string[];
  kept: readonly KeptVersion[];
}

export type { KeptVersion, ModAbout };
