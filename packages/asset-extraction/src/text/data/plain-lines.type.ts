/* @layer shared-asset-extraction @kind types */
interface NamedLines {
  lines: readonly string[];
  names: Readonly<Record<string, string>>;
}

export type { NamedLines };
