/* @layer packages @kind types */
interface ExampleMod {
  name: string;
  files: ReadonlyMap<string, string | Uint8Array>;
  expected: readonly string[];
}

export type { ExampleMod };
